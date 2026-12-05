"use client";

import type { Monaco, OnChange, OnMount } from "@monaco-editor/react";
import { Editor } from "@monaco-editor/react";
import { cn } from "cn";
import type { editor } from "monaco-editor";
import { type FC, useEffect, useRef, useState } from "react";

import { EditorLoading } from "@/components/monaco-editor/EditorLoading";
import { getLanguageLabel, LanguageSelect } from "@/components/monaco-editor/LanguageSelect.tsx";
import PageContainer from "@/components/PageContainer";
import { useEditorReady } from "@/hooks/use-editor-ready";
import "@/lib/monaco";
import useJSONFormatterStore from "@/stores/JSONFormatterStore.ts";

/** 输入停下后再判定，避免每敲一个字符就跑一次打分 */
const DETECT_DELAY = 500;

/** 语言下拉里代表「跟随内容自动判定」的选项值 */
const AUTO_LANGUAGE = "auto";

export const Component: FC = () => {
  const { ready, markReady } = useEditorReady();
  const [editorStatus, setEditorStatus] = useState({
    lineNumber: 0,
    column: 0,
  });
  const editorRef = useRef<editor.IStandaloneCodeEditor>(undefined);
  const monacoRef = useRef<Monaco>(undefined);
  const { value, setValue, options, language, languageLocked, setLanguage, setLanguageLocked } =
    useJSONFormatterStore();

  useEffect(() => {
    editorRef.current?.updateOptions(options);
  }, [options]);

  // 内容为空时解除锁定，回到自动识别
  useEffect(() => {
    if (!value?.trim()) {
      setLanguageLocked(false);
    }
  }, [value, setLanguageLocked]);

  // 未手动选择过语言时，按内容自动识别；识别模块按需加载，不进入首屏
  useEffect(() => {
    if (languageLocked || !value?.trim()) {
      return;
    }

    let cancelled = false;
    const timer = setTimeout(() => {
      void import("@/lib/detect-language").then(({ detectLanguage }) => {
        if (cancelled) {
          return;
        }
        // 阈值与嵌套判断都在 detectLanguage 内部完成，返回 null 表示保持现状
        const detected = detectLanguage(value);
        if (detected) {
          setLanguage(detected.language);
        }
      });
    }, DETECT_DELAY);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [value, languageLocked, setLanguage]);

  const handleEditorDidMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;
    monacoRef.current = monaco;

    // 光标变化
    editor.onDidChangeCursorPosition((event) => {
      setEditorStatus((oldVal) => {
        return {
          ...oldVal,
          lineNumber: event.position.lineNumber,
          column: event.position.column,
        };
      });
    });

    monaco.json.jsonDefaults.setDiagnosticsOptions({
      allowComments: true,
      trailingCommas: "error",
    });

    // Tailwind 的 @theme/@apply 规则 monaco 不认识，关掉 CSS 语法校验只保留着色
    monaco.css.cssDefaults.setDiagnosticsOptions({ validate: false });

    monaco.html.registerHTMLLanguageService(
      "xml",
      {},
      {
        documentFormattingEdits: true,
      },
    );

    markReady();
  };

  const handleEditorChange: OnChange = (nextValue, _event) => {
    setValue(nextValue || "");
    // editorRef.current?.getAction("editor.action.formatDocument")?.run();
  };

  const handleLanguageChange = (next: string) => {
    if (next === AUTO_LANGUAGE) {
      // 解除锁定，交给上面那个 effect 重新判定
      setLanguageLocked(false);
      return;
    }
    setLanguage(next);
    setLanguageLocked(true);
  };

  return (
    <PageContainer size="wide" fill className="gap-3">
      <div className="shrink-0">
        <LanguageSelect
          value={languageLocked ? language : AUTO_LANGUAGE}
          onChange={handleLanguageChange}
          extraOption={{
            value: AUTO_LANGUAGE,
            label: languageLocked ? "自动识别" : `自动识别 · ${getLanguageLabel(language ?? "plaintext")}`,
          }}
        />
      </div>
      <div className="min-h-0 flex-1 overflow-hidden rounded-lg border">
        <div
          className={cn("h-full w-full bg-muted transition-opacity duration-200", ready ? "opacity-100" : "opacity-0")}
        >
          <Editor
            height="100%"
            language={language}
            options={{
              automaticLayout: true,
              tabSize: options.tabSize,
              //  formatOnPaste: true,
              formatOnType: true,
              stickyTabStops: true,
              stickyScroll: {
                enabled: true,
                maxLineCount: 10,
                defaultModel: "foldingProviderModel",
              },
            }}
            theme="light"
            loading={<EditorLoading variant="light" />}
            defaultValue={value}
            onMount={handleEditorDidMount}
            onChange={handleEditorChange}
          />
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground tabular-nums">
        <span>{`Ln ${editorStatus.lineNumber}, Col ${editorStatus.column}`}</span>
        <span aria-hidden className="h-3 w-px bg-border" />
        <span>{`Space ${options.tabSize}`}</span>
        <span aria-hidden className="h-3 w-px bg-border" />
        <span>{getLanguageLabel(language ?? "plaintext")}</span>
      </div>
    </PageContainer>
  );
};
