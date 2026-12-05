import { nanoid } from "nanoid";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { AaExpense, AaMember } from "@/utils/aa-split.ts";
import { getToolUrl } from "@/utils/aa-split.ts";

/** 一次出行存一条行程，切换后成员和支出整体换掉 */
export interface AaTrip {
  id: string;
  name: string;
  /** 出行日期，YYYY-MM-DD，按本机时区取 */
  date: string;
  /** 出行天数，支出按 Day 1..N 分组 */
  dayCount: number;
  members: AaMember[];
  expenses: AaExpense[];
  updatedAt: number;
}

/** 本地日期，不能用 toISOString（UTC 会把早上 8 点前算成前一天） */
const today = (): string => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
};

const toDateString = (timestamp: number): string => {
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) {
    return today();
  }
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
};

const isDateString = (value: unknown): value is string => {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
};

const createMember = (name: string): AaMember => {
  return { id: nanoid(), name };
};

/** 新支出默认全员分摊：存空数组，这样后面再加人也能自动算进来 */
const createExpense = (payerId: string, day = 1): AaExpense => {
  return { id: nanoid(), title: "", amount: "", payerId, participantIds: [], day };
};

const createBlank = () => {
  const members = [createMember("A"), createMember("B")];
  return { members, expenses: [createExpense(members[0].id)], date: today(), dayCount: 1 };
};

const createTrip = (
  name: string,
  date: string,
  dayCount: number,
  members: AaMember[],
  expenses: AaExpense[],
): AaTrip => {
  return { id: nanoid(), name, date, dayCount, members, expenses, updatedAt: Date.now() };
};

interface AaSplitStore {
  members: AaMember[];
  expenses: AaExpense[];
  /** 当前行程的出行日期，草稿也有 */
  date: string;
  /** 当前行程的天数 */
  dayCount: number;
  trips: AaTrip[];
  /** null 表示当前是还没起名的草稿，改动只留在本机、不进列表 */
  currentTripId: string | null;
  addMember: (name: string) => void;
  renameMember: (id: string, name: string) => void;
  removeMember: (id: string) => void;
  /** 在指定的一天加一笔，不传就是第一天 */
  addExpense: (day?: number) => void;
  updateExpense: (id: string, patch: Partial<Omit<AaExpense, "id">>) => void;
  removeExpense: (id: string) => void;
  moveExpense: (from: number, to: number) => void;
  /** 拖动结束后整体重排，同时写入每笔所属的天 */
  setExpenses: (expenses: AaExpense[]) => void;
  addDay: () => void;
  /** 删掉某一天，这一天的支出并到相邻的天 */
  removeDay: (day: number) => void;
  reset: () => void;
  /** 改当前行程的出行日期，随成员支出一起自动保存 */
  setDate: (date: string) => void;
  /** 把当前内容另存成一条新行程 */
  saveTripAs: (name: string) => void;
  openTrip: (id: string) => void;
  newTrip: () => void;
  renameTrip: (id: string, name: string) => void;
  deleteTrip: (id: string) => void;
  importTrips: (payload: unknown) => number;
  exportTrips: () => string;
}

type TripSlice = Pick<AaSplitStore, "members" | "expenses" | "date" | "dayCount" | "trips" | "currentTripId">;

/** 当前行程的每次改动都实时写回列表，切换和刷新都不会丢 */
const withCurrentTripSaved = (
  state: TripSlice,
  patch: { members?: AaMember[]; expenses?: AaExpense[]; date?: string; dayCount?: number },
) => {
  const members = patch.members ?? state.members;
  const expenses = patch.expenses ?? state.expenses;
  const date = patch.date ?? state.date;
  const dayCount = patch.dayCount ?? state.dayCount;
  if (!state.currentTripId) {
    return { members, expenses, date, dayCount };
  }
  const currentTripId = state.currentTripId;
  return {
    members,
    expenses,
    date,
    dayCount,
    trips: state.trips.map((trip) => {
      return trip.id === currentTripId ? { ...trip, members, expenses, date, dayCount, updatedAt: Date.now() } : trip;
    }),
  };
};

/** 老数据没有 day，统一落到第一天 */
const normalizeExpenses = (expenses: AaExpense[]): AaExpense[] => {
  return expenses.map((expense) => {
    return Object.assign({}, expense, {
      participantIds: expense.participantIds ?? [],
      day: Number.isFinite(expense.day) && expense.day >= 1 ? expense.day : 1,
    });
  });
};

const isMemberList = (value: unknown): value is AaMember[] => {
  return Array.isArray(value) && value.every((item) => item && typeof item === "object");
};

const isExpenseList = (value: unknown): value is AaExpense[] => {
  return Array.isArray(value) && value.every((item) => item && typeof item === "object");
};

/** 兼容「整个文件导出的 trips 数组」和「单条行程」两种格式 */
const pickTrips = (payload: unknown): AaTrip[] => {
  const source = Array.isArray(payload) ? payload : payload && typeof payload === "object" ? [payload] : [];
  const trips: AaTrip[] = [];
  source.forEach((item) => {
    if (!item || typeof item !== "object") {
      return;
    }
    const raw = item as { trips?: unknown; date?: unknown };
    const list = Array.isArray(raw.trips) ? raw.trips : [raw];
    list.forEach((entry) => {
      if (!entry || typeof entry !== "object") {
        return;
      }
      const candidate = entry as {
        name?: unknown;
        date?: unknown;
        dayCount?: unknown;
        members?: unknown;
        expenses?: unknown;
      };
      if (!isMemberList(candidate.members) || !isExpenseList(candidate.expenses)) {
        return;
      }
      const name = typeof candidate.name === "string" && candidate.name.trim() ? candidate.name.trim() : "导入的行程";
      const date = isDateString(candidate.date) ? candidate.date : today();
      const expenses = normalizeExpenses(candidate.expenses);
      const maxDay = expenses.reduce((max, expense) => {
        return Math.max(max, expense.day);
      }, 1);
      const dayCount =
        typeof candidate.dayCount === "number" && candidate.dayCount >= maxDay ? candidate.dayCount : maxDay;
      trips.push(createTrip(name, date, dayCount, candidate.members, expenses));
    });
  });
  return trips;
};

const useAaSplitStore = create<AaSplitStore>()(
  persist(
    (set, get) => ({
      ...createBlank(),
      trips: [],
      currentTripId: null,
      addMember: (name) =>
        set((state) => {
          return withCurrentTripSaved(state, { members: [...state.members, createMember(name)] });
        }),
      renameMember: (id, name) =>
        set((state) => {
          return withCurrentTripSaved(state, {
            members: state.members.map((member) => {
              return member.id === id ? { ...member, name } : member;
            }),
          });
        }),
      removeMember: (id) =>
        set((state) => {
          const members = state.members.filter((member) => member.id !== id);
          // 删掉的成员如果正在付某笔钱，把这笔改挂到剩下的第一位，避免金额凭空消失
          const fallbackId = members[0]?.id ?? "";
          const expenses = state.expenses.map((expense) => {
            const participantIds = expense.participantIds.filter((item) => item !== id);
            return {
              ...expense,
              payerId: expense.payerId === id ? fallbackId : expense.payerId,
              participantIds,
            };
          });
          return withCurrentTripSaved(state, { members, expenses });
        }),
      addExpense: (day) =>
        set((state) => {
          const target = Math.min(Math.max(day ?? 1, 1), Math.max(state.dayCount, 1));
          return withCurrentTripSaved(state, {
            expenses: [...state.expenses, createExpense(state.members[0]?.id ?? "", target)],
          });
        }),
      updateExpense: (id, patch) =>
        set((state) => {
          return withCurrentTripSaved(state, {
            expenses: state.expenses.map((expense) => {
              return expense.id === id ? { ...expense, ...patch } : expense;
            }),
          });
        }),
      removeExpense: (id) =>
        set((state) => {
          return withCurrentTripSaved(state, {
            expenses: state.expenses.filter((expense) => expense.id !== id),
          });
        }),
      moveExpense: (from, to) =>
        set((state) => {
          if (from === to || from < 0 || to < 0 || from >= state.expenses.length || to >= state.expenses.length) {
            return {};
          }
          const expenses = [...state.expenses];
          const [moved] = expenses.splice(from, 1);
          expenses.splice(to, 0, moved);
          return withCurrentTripSaved(state, { expenses });
        }),
      setExpenses: (expenses) =>
        set((state) => {
          return withCurrentTripSaved(state, { expenses });
        }),
      addDay: () =>
        set((state) => {
          return withCurrentTripSaved(state, { dayCount: state.dayCount + 1 });
        }),
      removeDay: (day) =>
        set((state) => {
          // 只剩一天时不让删；删中间的天，后面的整体前移
          if (state.dayCount <= 1 || day < 1 || day > state.dayCount) {
            return {};
          }
          // 这一天的支出并到相邻的天：优先前一天，第一天则并到后一天
          const target = day > 1 ? day - 1 : day + 1;
          const fallbackDay = target > day ? target - 1 : target;
          const expenses = state.expenses.map((expense) => {
            if (expense.day === day) {
              return { ...expense, day: fallbackDay };
            }
            return expense.day > day ? { ...expense, day: expense.day - 1 } : expense;
          });
          return withCurrentTripSaved(state, { expenses, dayCount: state.dayCount - 1 });
        }),
      reset: () =>
        set((state) => {
          return withCurrentTripSaved(state, createBlank());
        }),
      saveTripAs: (name) =>
        set((state) => {
          const trip = createTrip(
            name.trim() || "未命名行程",
            state.date,
            state.dayCount,
            state.members,
            state.expenses,
          );
          return { trips: [...state.trips, trip], currentTripId: trip.id };
        }),
      openTrip: (id) =>
        set((state) => {
          const trip = state.trips.find((item) => item.id === id);
          if (!trip) {
            return {};
          }
          return {
            currentTripId: trip.id,
            members: trip.members,
            expenses: trip.expenses,
            date: trip.date,
            dayCount: trip.dayCount,
          };
        }),
      newTrip: () =>
        set(() => {
          return { ...createBlank(), currentTripId: null };
        }),
      setDate: (date) =>
        set((state) => {
          if (!isDateString(date)) {
            return {};
          }
          return withCurrentTripSaved(state, { date });
        }),
      renameTrip: (id, name) =>
        set((state) => {
          const next = name.trim();
          if (!next) {
            return {};
          }
          return {
            trips: state.trips.map((trip) => {
              return trip.id === id ? { ...trip, name: next, updatedAt: Date.now() } : trip;
            }),
          };
        }),
      deleteTrip: (id) =>
        set((state) => {
          const trips = state.trips.filter((trip) => trip.id !== id);
          if (state.currentTripId !== id) {
            return { trips };
          }
          // 删掉的是当前行程：落到剩下最近改过的一条，没有就回到空白草稿
          const fallback = trips.toSorted((a, b) => {
            return b.updatedAt - a.updatedAt;
          })[0];
          if (!fallback) {
            return { trips, ...createBlank(), currentTripId: null };
          }
          return {
            trips,
            currentTripId: fallback.id,
            members: fallback.members,
            expenses: fallback.expenses,
            date: fallback.date,
            dayCount: fallback.dayCount,
          };
        }),
      importTrips: (payload) => {
        const imported = pickTrips(payload);
        if (imported.length === 0) {
          return 0;
        }
        set((state) => {
          return { trips: [...state.trips, ...imported] };
        });
        return imported.length;
      },
      exportTrips: () => {
        // 只导出必要字段，文件里看到的就是「名称 + 日期 + 天数 + 成员 + 支出」
        const trips = get().trips.map((trip) => {
          return {
            name: trip.name,
            date: trip.date,
            dayCount: trip.dayCount,
            members: trip.members,
            expenses: trip.expenses,
          };
        });
        const tool = { name: "Toolbox AA 分摊", url: getToolUrl() };
        return JSON.stringify({ version: 5, tool, exportedAt: new Date().toISOString(), trips }, null, 2);
      },
    }),
    {
      name: "aa-split",
      storage: createJSONStorage(() => localStorage),
      migrate: (persistedState) => {
        const state = (persistedState ?? {}) as Partial<AaSplitStore>;
        const expenses = normalizeExpenses(state.expenses ?? []);
        const maxDay = expenses.reduce((max, expense) => {
          return Math.max(max, expense.day);
        }, 1);
        // 老版本只有一份数据，包成一条行程挂上去，刷新后不丢
        if (!Array.isArray(state.trips)) {
          const trip = createTrip("默认行程", state.date ?? today(), maxDay, state.members ?? [], expenses);
          return {
            ...state,
            expenses,
            date: trip.date,
            dayCount: maxDay,
            trips: [trip],
            currentTripId: trip.id,
          } as AaSplitStore;
        }
        // v3 的行程没有日期、v4 没有天数，缺什么补什么
        const trips = state.trips.map((trip) => {
          const tripExpenses = normalizeExpenses(trip.expenses ?? []);
          const tripMaxDay = tripExpenses.reduce((max, expense) => {
            return Math.max(max, expense.day);
          }, 1);
          return {
            ...trip,
            date: isDateString(trip.date) ? trip.date : toDateString(trip.updatedAt),
            dayCount: typeof trip.dayCount === "number" && trip.dayCount >= tripMaxDay ? trip.dayCount : tripMaxDay,
            expenses: tripExpenses,
          };
        });
        const current = trips.find((trip) => trip.id === state.currentTripId);
        return {
          ...state,
          expenses,
          trips,
          date: isDateString(state.date) ? state.date : (current?.date ?? today()),
          dayCount: typeof state.dayCount === "number" && state.dayCount >= maxDay ? state.dayCount : maxDay,
        } as AaSplitStore;
      },
      version: 5,
    },
  ),
);

export default useAaSplitStore;
