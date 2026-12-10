import { Editor, type OnChange, type OnMount } from "@monaco-editor/react";
import { cn } from "@workspace/ui/lib/utils";
import type { FC } from "react";

import { useEditorReady } from "@/hooks/use-editor-ready";

import { EditorLoading } from "./EditorLoading";

interface Props {
  value: string;
  onChange?: (value: string) => void;
  language?: string;
  readOnly?: boolean;
  height?: number | string;
  lineNumbers?: boolean;
  wordWrap?: boolean;
  fontSize?: number;
  onMount?: OnMount;
}

/**
 * 全站统一的代码编辑面板：浅色主题、关闭 minimap 与粘性滚动，只暴露页面实际用到的开关，
 * Monaco 实例与 worker 由 `@/lib/monaco` 统一注册。
 */
export const CodeEditor: FC<Props> = ({
  value,
  onChange,
  language = "plaintext",
  readOnly = false,
  height = "100%",
  lineNumbers = true,
  wordWrap = true,
  fontSize = 14,
  onMount,
}) => {
  const { ready, markReady } = useEditorReady();

  const handleChange: OnChange = (nextValue) => {
    onChange?.(nextValue ?? "");
  };

  const handleMount: OnMount = (editor, monaco) => {
    onMount?.(editor, monaco);
    markReady();
  };

  return (
    <div className={cn("bg-muted h-full w-full transition-opacity duration-200", ready ? "opacity-100" : "opacity-0")}>
      <Editor
        height={height}
        language={language}
        theme="light"
        value={value}
        onChange={handleChange}
        onMount={handleMount}
        loading={<EditorLoading />}
        options={{
          readOnly,
          readOnlyMessage: { value: "只读" },
          lineNumbers: lineNumbers ? "on" : "off",
          wordWrap: wordWrap ? "on" : "off",
          fontSize,
          tabSize: 2,
          automaticLayout: true,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          stickyScroll: { enabled: false },
          renderLineHighlight: "line",
          padding: { top: 8, bottom: 8 },
          scrollbar: { verticalScrollbarSize: 10, horizontalScrollbarSize: 10 },
        }}
      />
    </div>
  );
};
