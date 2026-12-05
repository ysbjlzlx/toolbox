import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { parser } from "@/utils/formatter.ts";

export const FORMATTER_LANGUAGES: { label: string; value: parser }[] = [
  { label: "JSON", value: "json" },
  { label: "JSON5", value: "json5" },
  { label: "YAML", value: "yaml" },
  { label: "XML", value: "xml" },
  { label: "CSS", value: "css" },
  { label: "HTML", value: "html" },
  { label: "Markdown", value: "markdown" },
  { label: "Groovy", value: "groovy" },
];

const SUPPORTED = new Set(FORMATTER_LANGUAGES.map((item) => item.value));

/** 识别不出可格式化的语言时落到纯文本，避免显示成某种语言却格式化不了 */
export type FormatterLanguage = parser | "plaintext";

const isSupported = (value?: string): value is parser => {
  return SUPPORTED.has(value as parser);
};

/** 旧版 JSON Formatter 的持久化数据，首次打开新页面时沿用它的内容 */
const LEGACY_KEY = "json-formatter";

const readLegacy = (): { value?: string; language?: parser } => {
  try {
    const raw = localStorage.getItem(LEGACY_KEY);
    if (!raw) {
      return {};
    }
    const state = (JSON.parse(raw) as { state?: { value?: string; language?: string } }).state;
    return {
      value: typeof state?.value === "string" ? state.value : undefined,
      language: isSupported(state?.language) ? state.language : undefined,
    };
  } catch {
    return {};
  }
};

const legacy = readLegacy();

interface CodeFormatterStore {
  value: string;
  language: FormatterLanguage;
  /** 用户手动选过语言后置为 true，自动识别不再覆盖 */
  languageLocked: boolean;
  wrap: boolean;

  setValue: (value: string) => void;
  setLanguage: (language: FormatterLanguage) => void;
  setLanguageLocked: (locked: boolean) => void;
  setWrap: (wrap: boolean) => void;
}

const useCodeFormatterStore = create<CodeFormatterStore>()(
  persist(
    (set) => ({
      value: legacy.value ?? "",
      language: legacy.language ?? "plaintext",
      languageLocked: false,
      wrap: true,
      setValue: (value) => set(() => ({ value })),
      setLanguage: (language) => set(() => ({ language })),
      setLanguageLocked: (locked) => set(() => ({ languageLocked: locked })),
      setWrap: (wrap) => set(() => ({ wrap })),
    }),
    { name: "code-formatter", storage: createJSONStorage(() => localStorage) },
  ),
);

export default useCodeFormatterStore;
