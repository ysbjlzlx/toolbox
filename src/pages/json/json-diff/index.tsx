import { DiffEditor, type DiffOnMount, type Monaco } from "@monaco-editor/react";
import type { editor } from "monaco-editor";
import { type FC, useRef } from "react";

import { LanguageSelect } from "@/components/monaco-editor/LanguageSelect.tsx";
import PageContainer from "@/components/PageContainer";
import "@/lib/monaco";
import useJsonDiffStore from "@/stores/JsonDiffStore.ts";

export const Component: FC = () => {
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
  };

  return (
    <PageContainer size="wide" fill className="gap-3">
      <div className="shrink-0">
        <LanguageSelect value={language} onChange={setLanguage} />
      </div>
      <div className="min-h-0 flex-1 overflow-hidden rounded-lg border">
        <DiffEditor language={language} onMount={onMount} options={{ originalEditable: true, readOnly: false }} />
      </div>
    </PageContainer>
  );
};
