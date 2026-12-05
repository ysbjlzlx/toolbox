import type { editor } from "monaco-editor";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface JSONFormatterStore {
  value: string;
  options: editor.IEditorOptions & editor.IGlobalEditorOptions;
  language: string;
  /** 用户手动选过语言后置为 true，自动识别不再覆盖 */
  languageLocked?: boolean;
  setValue: (value: string) => void;
  setOptions: (options: editor.IStandaloneEditorConstructionOptions) => void;
  setLanguage: (language: string) => void;
  setLanguageLocked: (locked: boolean) => void;
}

const useJSONFormatterStore = create<JSONFormatterStore>()(
  persist(
    (set) => ({
      value: "// some code here",
      options: { tabSize: 2 },
      language: "json",
      languageLocked: false,
      setValue: (value: string) => set(() => ({ value: value })),
      setOptions: (options) => set(() => ({ options })),
      setLanguage: (language: string) => set(() => ({ language })),
      setLanguageLocked: (locked) => set(() => ({ languageLocked: locked })),
    }),
    { name: "json-formatter", storage: createJSONStorage(() => localStorage) },
  ),
);

export default useJSONFormatterStore;
