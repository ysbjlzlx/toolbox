import type { Content } from "vanilla-jsoneditor";
import { Mode } from "vanilla-jsoneditor";

/** localStorage 中单个 JSON 标签保存的结构，字段与历史版本保持一致 */
export interface JsonEditorState {
  mode: Mode;
  askToFormat: boolean;
  content: Content;
}

export const DEFAULT_JSON_EDITOR_STATE: JsonEditorState = {
  mode: Mode.text,
  askToFormat: false,
  content: { text: "" },
};

const MODES = new Set<string>(Object.values(Mode));

/** 标签的本地存储键，形如 `json-0` */
export const jsonEditorStorageKey = (key: string) => `json-${key}`;

/**
 * 兜底历史数据：早期版本可能写过 `any` 结构、旧模式名或半截对象，
 * 这里统一收敛成合法状态，避免把脏值直接交给编辑器。
 */
export const normalizeJsonEditorState = (raw: unknown): JsonEditorState => {
  if (!raw || typeof raw !== "object") {
    return DEFAULT_JSON_EDITOR_STATE;
  }

  const value = raw as Partial<JsonEditorState>;

  return {
    mode:
      typeof value.mode === "string" && MODES.has(value.mode) ? (value.mode as Mode) : DEFAULT_JSON_EDITOR_STATE.mode,
    askToFormat: value.askToFormat ?? DEFAULT_JSON_EDITOR_STATE.askToFormat,
    content: value.content ?? DEFAULT_JSON_EDITOR_STATE.content,
  };
};

/** 反序列化 localStorage 里的原始字符串，解析失败时回落到默认状态 */
export const deserializeJsonEditorState = (raw: string): JsonEditorState => {
  try {
    return normalizeJsonEditorState(JSON.parse(raw));
  } catch {
    return DEFAULT_JSON_EDITOR_STATE;
  }
};

export const clearJsonEditorState = (key: string) => {
  localStorage.removeItem(jsonEditorStorageKey(key));
};
