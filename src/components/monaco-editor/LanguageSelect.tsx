import type { FC } from "react";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";

const languageOptions = [
  { value: "typescript", label: "TypeScript" },
  { value: "javascript", label: "JavaScript" },
  { value: "css", label: "CSS" },
  { value: "less", label: "LESS" },
  { value: "scss", label: "SCSS" },
  { value: "json", label: "JSON" },
  { value: "html", label: "HTML" },
  { value: "xml", label: "XML" },
  { value: "php", label: "PHP" },
  { value: "csharp", label: "C#" },
  { value: "cpp", label: "C++" },
  { value: "razor", label: "Razor" },
  { value: "markdown", label: "Markdown" },
  { value: "diff", label: "Diff" },
  { value: "java", label: "Java" },
  { value: "vb", label: "VB" },
  { value: "coffee", label: "CoffeeScript" },
  { value: "handlebars", label: "Handlebars" },
  { value: "bat", label: "Batch" },
  { value: "pug", label: "Pug" },
  { value: "fsharp", label: "F#" },
  { value: "lua", label: "Lua" },
  { value: "powershell", label: "Powershell" },
  { value: "python", label: "Python" },
  { value: "ruby", label: "Ruby" },
  { value: "sass", label: "SASS" },
  { value: "r", label: "R" },
  { value: "objective-c", label: "Objective-C" },
];

type LanguageOption = (typeof languageOptions)[number];

interface Props {
  value?: string;
  onChange?: (value: string) => void;
}

export const LanguageSelect: FC<Props> = ({ value, onChange }) => {
  const selected = languageOptions.find((item) => item.value === value) ?? null;

  return (
    <Combobox<LanguageOption>
      items={languageOptions}
      value={selected}
      onValueChange={(next) => {
        if (next) {
          onChange?.(next.value);
        }
      }}
      itemToStringLabel={(item) => item.label}
      itemToStringValue={(item) => item.value}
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
