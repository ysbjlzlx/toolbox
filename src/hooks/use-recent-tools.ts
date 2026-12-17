import { useSyncExternalStore } from "react";

const STORAGE_KEY = "toolbox:recent";
const CHANGE_EVENT = "toolbox:recent-change";
const MAX_RECENT = 4;

const readRecent = (): string[] => {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((item): item is string => typeof item === "string").slice(0, MAX_RECENT);
  } catch {
    return [];
  }
};

let snapshot: string[] = readRecent();

const emitChange = () => {
  window.dispatchEvent(new Event(CHANGE_EVENT));
};

const subscribe = (onStoreChange: () => void) => {
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      snapshot = readRecent();
      onStoreChange();
    }
  };

  window.addEventListener(CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", onStorage);

  return () => {
    window.removeEventListener(CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", onStorage);
  };
};

const getSnapshot = () => snapshot;

/** 最近打开过的工具路径，读取自 localStorage，跨组件与标签页同步 */
export const useRecentTools = () => useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

/** 记录一次工具访问，重复访问会提到最前 */
export const recordRecentTool = (path: string) => {
  if (!path || path === "/") {
    return;
  }

  const next = [path, ...snapshot.filter((item) => item !== path)].slice(0, MAX_RECENT);

  if (next.length === snapshot.length && next.every((item, index) => item === snapshot[index])) {
    return;
  }

  snapshot = next;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // 隐私模式等场景写不进去时，只保留内存里的最近记录
  }

  emitChange();
};
