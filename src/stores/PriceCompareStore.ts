import { nanoid } from "nanoid";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { PriceItem } from "@/utils/price-compare.ts";

/** 保存下来的一组比价，例如「香皂 250g / 380g 两版」 */
export interface PriceComparison {
  id: string;
  title: string;
  createdAt: number;
  items: PriceItem[];
}

const createItem = (name = "", price = "", quantity = "", unit: PriceItem["unit"] = "g"): PriceItem => {
  return { id: nanoid(), name, price, quantity, unit };
};

/** 0 -> A、25 -> Z、26 -> AA，够区分几十个规格 */
const toLabel = (index: number): string => {
  const letter = String.fromCharCode(65 + (index % 26));
  return index < 26 ? letter : `${toLabel(Math.floor(index / 26) - 1)}${letter}`;
};

/** 取一个还没被占用的字母：A、B、C…，用户手动改过的名字不占位 */
const nextLabel = (items: PriceItem[]): string => {
  const used = new Set(items.map((item) => item.name.trim()).filter((name) => /^[A-Z]{1,3}$/.test(name)));
  let index = 0;
  while (used.has(toLabel(index))) {
    index += 1;
  }
  return toLabel(index);
};

/** 首次进入只给一个空行，名称从 A 开始 */
const initialItems = (): PriceItem[] => {
  return [createItem("A")];
};

/** 旧数据里没有名字的行按顺序补上 A、B、C */
const fillMissingNames = (items: PriceItem[]): PriceItem[] => {
  const used = new Set(items.map((item) => item.name.trim()).filter(Boolean));
  let index = 0;

  return items.map((item) => {
    if (item.name.trim()) {
      return item;
    }

    while (used.has(toLabel(index))) {
      index += 1;
    }
    const name = toLabel(index);
    used.add(name);
    return { ...item, name };
  });
};

interface PriceCompareStore {
  items: PriceItem[];
  history: PriceComparison[];
  /** 当前工作区来自哪条历史记录，null 表示这是新的一组 */
  editingId: string | null;
  /** 该条历史的名字，保存弹窗里用来预填 */
  editingTitle: string;
  addItem: () => void;
  updateItem: (id: string, patch: Partial<Omit<PriceItem, "id">>) => void;
  removeItem: (id: string) => void;
  duplicateItem: (id: string) => void;
  reset: () => void;
  save: (title: string, asNew?: boolean) => void;
  load: (id: string) => void;
  removeHistory: (id: string) => void;
  clearHistory: () => void;
}

const usePriceCompareStore = create<PriceCompareStore>()(
  persist(
    (set) => ({
      items: initialItems(),
      history: [],
      editingId: null,
      editingTitle: "",
      addItem: () =>
        set((state) => {
          return { items: [...state.items, createItem(nextLabel(state.items))] };
        }),
      updateItem: (id, patch) =>
        set((state) => {
          return {
            items: state.items.map((item) => {
              return item.id === id ? { ...item, ...patch } : item;
            }),
          };
        }),
      removeItem: (id) =>
        set((state) => {
          return { items: state.items.filter((item) => item.id !== id) };
        }),
      duplicateItem: (id) =>
        set((state) => {
          const index = state.items.findIndex((item) => item.id === id);
          if (index < 0) {
            return {};
          }

          const source = state.items[index];
          const copy: PriceItem = { ...source, id: nanoid(), name: nextLabel(state.items) };
          const items = [...state.items];
          items.splice(index + 1, 0, copy);
          return { items };
        }),
      reset: () => set(() => ({ items: [createItem("A")], editingId: null, editingTitle: "" })),
      save: (title, asNew = false) =>
        set((state) => {
          // 空行不留在历史里，回看时才不会是一堆空行
          const filled = state.items.filter((item) => {
            return item.name.trim() || item.price.trim() || item.quantity.trim();
          });
          if (filled.length === 0) {
            return {};
          }

          const finalTitle = title.trim() || filled[0].name.trim() || "未命名比价";
          // 快照一份，之后改工作区不会动到已保存的记录
          const snapshot = filled.map((item) => {
            return Object.assign({}, item);
          });
          const target =
            !asNew && state.editingId ? state.history.find((item) => item.id === state.editingId) : undefined;

          // 覆盖已有的那条：id 不变，时间刷成现在，历史里仍排在最前
          if (target) {
            return {
              editingTitle: finalTitle,
              history: state.history.map((item) => {
                return item.id === target.id
                  ? { ...item, title: finalTitle, items: snapshot, createdAt: Date.now() }
                  : item;
              }),
            };
          }

          const comparison: PriceComparison = {
            createdAt: Date.now(),
            id: nanoid(),
            items: snapshot,
            title: finalTitle,
          };

          // 另存为出来的这份成为新的编辑对象，之后再点保存就是继续改它
          return { history: [comparison, ...state.history], editingId: comparison.id, editingTitle: finalTitle };
        }),
      load: (id) =>
        set((state) => {
          const target = state.history.find((item) => item.id === id);
          if (!target) {
            return {};
          }
          // 重新生成 id，避免和当前列表里的行撞上
          return {
            items: target.items.map((item) => {
              return Object.assign({}, item, { id: nanoid() });
            }),
            editingId: target.id,
            editingTitle: target.title,
          };
        }),
      removeHistory: (id) =>
        set((state) => {
          const removingCurrent = state.editingId === id;
          return {
            history: state.history.filter((item) => item.id !== id),
            ...(removingCurrent ? { editingId: null, editingTitle: "" } : {}),
          };
        }),
      clearHistory: () => set(() => ({ history: [] })),
    }),
    {
      name: "price-compare",
      storage: createJSONStorage(() => localStorage),
      // 之前存下来的行没有默认名字，升级时补上，不然看不出变化
      migrate: (persistedState) => {
        const state = (persistedState ?? {}) as Partial<PriceCompareStore>;
        return {
          ...state,
          history: state.history ?? [],
          items: Array.isArray(state.items) ? fillMissingNames(state.items) : initialItems(),
          editingId: state.editingId ?? null,
          editingTitle: state.editingTitle ?? "",
        } as PriceCompareStore;
      },
      version: 1,
    },
  ),
);

export default usePriceCompareStore;
