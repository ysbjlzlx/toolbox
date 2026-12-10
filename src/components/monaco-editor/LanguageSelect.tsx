import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@workspace/ui/components/combobox";
import { languages } from "monaco-editor";
import type { FC } from "react";

interface LanguageOption {
  value: string;
  label: string;
}

/**
 * 直接取 monaco 已注册的语言，避免手写列表随 monaco 版本漂移。
 * 展示名优先用别名里带大写字母的那个（TypeScript / C# / Objective-C），
 * 没有合适别名时退回语言 id。
 */
const languageOptions: LanguageOption[] = languages
  .getLanguages()
  .map(({ id, aliases }) => {
    return { value: id, label: aliases?.find((alias) => /[A-Z]/.test(alias)) ?? id };
  })
  .toSorted((a, b) => {
    return a.label.localeCompare(b.label, "en");
  });

/** 取语言的展示名，找不到时退回原始 id */
export const getLanguageLabel = (id: string): string => {
  return languageOptions.find((item) => item.value === id)?.label ?? id;
};

interface Props {
  value?: string;
  onChange?: (value: string) => void;
  /** 追加到列表首位的额外选项，例如「自动识别」 */
  extraOption?: LanguageOption;
}

export const LanguageSelect: FC<Props> = ({ value, onChange, extraOption }) => {
  const items = extraOption ? [extraOption, ...languageOptions] : languageOptions;
  const selected = items.find((item) => item.value === value) ?? null;

  return (
    <Combobox<LanguageOption>
      items={items}
      value={selected}
      onValueChange={(next) => {
        if (next) {
          onChange?.(next.value);
        }
      }}
      itemToStringLabel={(item) => item.label}
      itemToStringValue={(item) => item.value}
      filter={(item, query) => {
        const keyword = query.trim().toLowerCase();
        return item.label.toLowerCase().includes(keyword) || item.value.toLowerCase().includes(keyword);
      }}
    >
      <ComboboxInput placeholder="选择语言" className="w-40" showClear />
      <ComboboxContent>
        <ComboboxEmpty>没有匹配的语言</ComboboxEmpty>
        <ComboboxList>
          {(item: LanguageOption) => (
            <ComboboxItem key={item.value} value={item}>
              {item.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
};
