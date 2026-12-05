import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface JsonDiffStore {
  original?: string;
  modified?: string;
  language?: string;
  /** 用户手动选过语言后置为 true，自动识别不再覆盖 */
  languageLocked?: boolean;

  setOriginal: (value: string) => void;
  setModified: (value: string) => void;
  setLanguage: (value: string) => void;
  setLanguageLocked: (locked: boolean) => void;
}

const useJsonDiffStore = create<JsonDiffStore>()(
  persist(
    (set) => ({
      original: ["one", "twod", "three", "four", "five"].join("\n"),
      modified: ["one", "Twod", "Three", "four", "fiveSix"].join("\n"),
      language: "json",
      languageLocked: false,
      setOriginal: (value) =>
        set(() => {
          return { original: value };
        }),
      setModified: (value) =>
        set(() => {
          return { modified: value };
        }),
      setLanguage: (value) =>
        set(() => {
          return { language: value };
        }),
      setLanguageLocked: (locked) =>
        set(() => {
          return { languageLocked: locked };
        }),
    }),
    { name: "json-diff", storage: createJSONStorage(() => localStorage) },
  ),
);

export default useJsonDiffStore;
