"use client";

import type { Monaco, OnChange, OnMount } from "@monaco-editor/react";
import { Editor } from "@monaco-editor/react";
import { cn } from "cn";
import type { editor } from "monaco-editor";
import { type FC, useEffect, useRef, useState } from "react";

import { EditorLoading } from "@/components/monaco-editor/EditorLoading";
import { LanguageSelect } from "@/components/monaco-editor/LanguageSelect.tsx";
import PageContainer from "@/components/PageContainer";
import { useEditorReady } from "@/hooks/use-editor-ready";
import "@/lib/monaco";
import useJSONFormatterStore from "@/stores/JSONFormatterStore.ts";

export const Component: FC = () => {
  const { ready, markReady } = useEditorReady();
  const [editorStatus, setEditorStatus] = useState({
    lineNumber: 0,
    column: 0,
  });
  const editorRef = useRef<editor.IStandaloneCodeEditor>(undefined);
  const monacoRef = useRef<Monaco>(undefined);
  const { value, setValue, options, language, setLanguage } = useJSONFormatterStore();

  useEffect(() => {
    editorRef.current?.updateOptions(options);
  }, [options]);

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

  return (
    <PageContainer size="wide" fill className="gap-3">
      <div className="shrink-0">
        <LanguageSelect value={language} onChange={setLanguage} />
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
        <span>JSON with Comments</span>
      </div>
    </PageContainer>
  );
};
