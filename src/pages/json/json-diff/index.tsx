import { DiffEditor, type DiffOnMount, type Monaco } from "@monaco-editor/react";
import { cn } from "cn";
import type { editor } from "monaco-editor";
import { type FC, useRef } from "react";

import { EditorLoading } from "@/components/monaco-editor/EditorLoading";
import { LanguageSelect } from "@/components/monaco-editor/LanguageSelect.tsx";
import PageContainer from "@/components/PageContainer";
import "@/lib/monaco";
import { useEditorReady } from "@/hooks/use-editor-ready";
import useJsonDiffStore from "@/stores/JsonDiffStore.ts";

export const Component: FC = () => {
  const { ready, markReady } = useEditorReady();
  const editorRef = useRef<editor.IStandaloneDiffEditor>(undefined);
  const monacoRef = useRef<Monaco>(undefined);
  const { original, modified, language, setOriginal, setModified, setLanguage } = useJsonDiffStore();

  const onMount: DiffOnMount = (editor, monaco) => {
    editorRef.current = editor;
    monacoRef.current = monaco;

    const originalEditor = editor.getOriginalEditor();
    originalEditor.setValue(original || "");
    originalEditor.onDidChangeModelContent(() => {
      setOriginal(originalEditor.getValue());
    });

    const modifiedEditor = editor.getModifiedEditor();
    modifiedEditor.setValue(modified || "");
    modifiedEditor.onDidChangeModelContent(() => {
      setModified(modifiedEditor.getValue());
    });
    monaco.json.jsonDefaults.setDiagnosticsOptions({
      allowComments: true,
    });
    markReady();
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
          <DiffEditor
            language={language}
            onMount={onMount}
            loading={<EditorLoading variant="light" />}
            options={{ originalEditable: true, readOnly: false }}
          />
        </div>
      </div>
    </PageContainer>
  );
};
