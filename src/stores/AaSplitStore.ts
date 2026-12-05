import { nanoid } from "nanoid";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { AaExpense, AaMember } from "@/utils/aa-split.ts";

const createMember = (name: string): AaMember => {
  return { id: nanoid(), name };
};

/** 新支出默认全员分摊：存空数组，这样后面再加人也能自动算进来 */
const createExpense = (payerId: string): AaExpense => {
  return { id: nanoid(), title: "", amount: "", payerId, participantIds: [] };
};

interface AaSplitStore {
  members: AaMember[];
  expenses: AaExpense[];
  addMember: (name: string) => void;
  renameMember: (id: string, name: string) => void;
  removeMember: (id: string) => void;
  addExpense: () => void;
  updateExpense: (id: string, patch: Partial<Omit<AaExpense, "id">>) => void;
  removeExpense: (id: string) => void;
  moveExpense: (from: number, to: number) => void;
  reset: () => void;
}

const initialState = () => {
  const members = [createMember("A"), createMember("B")];
  return { members, expenses: [createExpense(members[0].id)] };
};

const useAaSplitStore = create<AaSplitStore>()(
  persist(
    (set) => ({
      ...initialState(),
      addMember: (name) =>
        set((state) => {
          return { members: [...state.members, createMember(name)] };
        }),
      renameMember: (id, name) =>
        set((state) => {
          return {
            members: state.members.map((member) => {
              return member.id === id ? { ...member, name } : member;
            }),
          };
        }),
      removeMember: (id) =>
        set((state) => {
          const members = state.members.filter((member) => member.id !== id);
          // 删掉的成员如果正在付某笔钱，把这笔改挂到剩下的第一位，避免金额凭空消失
          const fallbackId = members[0]?.id ?? "";
          return {
            members,
            expenses: state.expenses.map((expense) => {
              const participantIds = expense.participantIds.filter((item) => item !== id);
              return {
                ...expense,
                payerId: expense.payerId === id ? fallbackId : expense.payerId,
                participantIds,
              };
            }),
          };
        }),
      addExpense: () =>
        set((state) => {
          return { expenses: [...state.expenses, createExpense(state.members[0]?.id ?? "")] };
        }),
      updateExpense: (id, patch) =>
        set((state) => {
          return {
            expenses: state.expenses.map((expense) => {
              return expense.id === id ? { ...expense, ...patch } : expense;
            }),
          };
        }),
      removeExpense: (id) =>
        set((state) => {
          return { expenses: state.expenses.filter((expense) => expense.id !== id) };
        }),
      moveExpense: (from, to) =>
        set((state) => {
          if (from === to || from < 0 || to < 0 || from >= state.expenses.length || to >= state.expenses.length) {
            return {};
          }
          const expenses = [...state.expenses];
          const [moved] = expenses.splice(from, 1);
          expenses.splice(to, 0, moved);
          return { expenses };
        }),
      reset: () => set(() => initialState()),
    }),
    {
      name: "aa-split",
      storage: createJSONStorage(() => localStorage),
      // 老数据没有参与人字段，按全员均摊处理（空数组就是全员）
      migrate: (persistedState) => {
        const state = (persistedState ?? {}) as Partial<AaSplitStore>;
        return {
          ...state,
          expenses: (state.expenses ?? []).map((expense) => {
            return Object.assign({}, expense, { participantIds: expense.participantIds ?? [] });
          }),
        } as AaSplitStore;
      },
      version: 2,
    },
  ),
);

export default useAaSplitStore;
