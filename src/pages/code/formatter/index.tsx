import type { OnMount } from "@monaco-editor/react";
import { Button } from "@workspace/ui/components/button";
import { Checkbox } from "@workspace/ui/components/checkbox";
import { FieldLabel } from "@workspace/ui/components/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import { type FC, useEffect, useRef, useState } from "react";

import { CodeEditor } from "@/components/monaco-editor/CodeEditor.tsx";
import { ToolPage } from "@/components/ToolPage";
import "@/lib/monaco";
import useCodeFormatterStore, { type FormatterLanguage, FORMATTER_LANGUAGES } from "@/stores/CodeFormatterStore.ts";
import { format } from "@/utils/formatter.ts";

/** 输入停下后再判定，避免每敲一个字符就跑一次打分 */
const DETECT_DELAY = 500;

/** 下拉里代表「跟随内容自动判定」的选项值 */
const AUTO_LANGUAGE = "auto";

/** Monaco 没有 Groovy 语法定义，退化为纯文本高亮，格式化仍走 groovy-beautify */
const monacoLanguageMap: Record<FormatterLanguage, string> = {
  css: "css",
  groovy: "plaintext",
  html: "html",
  json: "json",
  json5: "json",
  markdown: "markdown",
  plaintext: "plaintext",
  xml: "xml",
  yaml: "yaml",
};

const languageLabel = (value: FormatterLanguage) => {
  if (value === "plaintext") {
    return "纯文本";
  }
  return FORMATTER_LANGUAGES.find((item) => item.value === value)?.label ?? value;
};

export const Component: FC = () => {
  const { value, language, languageLocked, wrap, setValue, setLanguage, setLanguageLocked, setWrap } =
    useCodeFormatterStore();
  const [position, setPosition] = useState({ lineNumber: 0, column: 0 });
  const [formatting, setFormatting] = useState(false);

  // 快捷键与按钮都通过 ref 读取当前语言，避免闭包拿到旧值
  const languageRef = useRef(language);
  useEffect(() => {
    languageRef.current = language;
  }, [language]);

  // 内容为空时解除锁定，回到自动识别
  useEffect(() => {
    if (!value.trim()) {
      setLanguageLocked(false);
    }
  }, [value, setLanguageLocked]);

  // 未手动选择过语言时，按内容自动识别；识别模块按需加载，不进入首屏
  useEffect(() => {
    if (languageLocked || !value.trim()) {
      return;
    }

    let cancelled = false;
    const timer = setTimeout(() => {
      void import("@/lib/detect-language").then(({ detectFormatLanguage }) => {
        if (cancelled) {
          return;
        }
        // 识别范围已收窄到支持格式化的语言，识别不出就退回纯文本，不要装作能格式化
        setLanguage(detectFormatLanguage(value) ?? "plaintext");
      });
    }, DETECT_DELAY);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [value, languageLocked, setLanguage]);

  const runFormat = () => {
    const target = languageRef.current;
    if (target === "plaintext") {
      return;
    }
    setFormatting(true);
    format(value, target)
      .then((result) => {
        setValue(result);
      })
      .finally(() => {
        setFormatting(false);
      });
  };

  const handleLanguageChange = (next: string) => {
    if (next === AUTO_LANGUAGE) {
      // 解除锁定，交给上面那个 effect 重新判定
      setLanguageLocked(false);
      return;
    }
    setLanguage(next as FormatterLanguage);
    setLanguageLocked(true);
  };

  const onMount: OnMount = (editor, monaco) => {
    editor.onDidChangeCursorPosition((event) => {
      setPosition({ lineNumber: event.position.lineNumber, column: event.position.column });
    });

    // 保留原 Ace 的格式化快捷键：Cmd/Ctrl + Option/Alt + L
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyMod.Alt | monaco.KeyCode.KeyL, () => {
      runFormat();
    });
  };

  const selectItems = [
    {
      // 纯文本说明识别不出可格式化的语言，此时不显示后缀，避免读起来像一种语言
      label: languageLocked || language === "plaintext" ? "自动识别" : `自动识别 · ${languageLabel(language)}`,
      value: AUTO_LANGUAGE,
    },
    ...FORMATTER_LANGUAGES,
  ];

  return (
    <ToolPage
      size="wide"
      fill
      className="gap-3"
      title="Formatter"
      description="格式化 JSON / YAML / XML / CSS / HTML / Markdown，可自动识别"
    >
      <div className="flex shrink-0 flex-wrap items-center gap-3">
        <Select
          items={selectItems}
          value={languageLocked ? language : AUTO_LANGUAGE}
          onValueChange={(next) => {
            handleLanguageChange(next ?? AUTO_LANGUAGE);
          }}
        >
          <SelectTrigger className="w-44" aria-label="选择语言">
            <SelectValue placeholder="语言" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {selectItems.map((item) => {
                return (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                );
              })}
            </SelectGroup>
          </SelectContent>
        </Select>

        <div className="flex items-center gap-2">
          <Checkbox
            id="formatter-wrap"
            checked={wrap}
            onCheckedChange={(checked) => {
              setWrap(Boolean(checked));
            }}
          />
          <FieldLabel htmlFor="formatter-wrap">自动换行</FieldLabel>
        </div>

        <Button className="ml-auto" disabled={formatting || language === "plaintext"} onClick={runFormat}>
          {formatting ? "格式化中…" : "格式化"}
        </Button>
      </div>

      <div className="min-h-0 flex-1 overflow-hidden rounded-lg border">
        <CodeEditor
          value={value}
          onChange={setValue}
          language={monacoLanguageMap[language]}
          wordWrap={wrap}
          onMount={onMount}
        />
      </div>

      <div className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground tabular-nums">
        <span>{`Ln ${position.lineNumber}, Col ${position.column}`}</span>
        <span aria-hidden className="h-3 w-px bg-border" />
        <span>Space 2</span>
        <span aria-hidden className="h-3 w-px bg-border" />
        <span>{languageLabel(language)}</span>
      </div>
    </ToolPage>
  );
};
