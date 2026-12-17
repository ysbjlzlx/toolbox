import { DiffEditor, type DiffOnMount, type Monaco } from "@monaco-editor/react";
import { cn } from "@workspace/ui/lib/utils";
import type { editor } from "monaco-editor";
import { type FC, useEffect, useMemo, useRef } from "react";

import { EditorLoading } from "@/components/monaco-editor/EditorLoading";
import { getLanguageLabel, LanguageSelect } from "@/components/monaco-editor/LanguageSelect.tsx";
import { ToolPage } from "@/components/ToolPage";
import { useEditorReady } from "@/hooks/use-editor-ready";
import "@/lib/monaco";
import useJsonDiffStore from "@/stores/JsonDiffStore.ts";

/** 输入停下后再判定，避免每敲一个字符就跑一次打分 */
const DETECT_DELAY = 500;

/** 语言下拉里代表「跟随内容自动判定」的选项值 */
const AUTO_LANGUAGE = "auto";

export const Component: FC = () => {
  const { ready, markReady } = useEditorReady();
  const editorRef = useRef<editor.IStandaloneDiffEditor>(undefined);
  const monacoRef = useRef<Monaco>(undefined);
  const { original, modified, language, languageLocked, setOriginal, setModified, setLanguage, setLanguageLocked } =
    useJsonDiffStore();

  // 内容为空时解除锁定，回到自动识别
  useEffect(() => {
    if (!original?.trim() && !modified?.trim()) {
      setLanguageLocked(false);
    }
  }, [original, modified, setLanguageLocked]);

  // 未手动选择过语言时，按内容自动识别；识别模块按需加载，不进入首屏
  useEffect(() => {
    if (languageLocked) {
      return;
    }

    const source = (modified?.length ?? 0) >= (original?.length ?? 0) ? modified : original;
    if (!source?.trim()) {
      return;
    }

    let cancelled = false;
    const timer = setTimeout(() => {
      void import("@/lib/detect-language").then(({ detectLanguage }) => {
        if (cancelled) {
          return;
        }
        // 阈值与嵌套判断都在 detectLanguage 内部完成，返回 null 表示保持现状
        const detected = detectLanguage(source);
        if (detected) {
          setLanguage(detected.language);
        }
      });
    }, DETECT_DELAY);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [original, modified, languageLocked, setLanguage]);

  // legacy 算法在大文档（上万行、重复结构）下比 advanced 快一个数量级：
  // advanced 的字符级精修会让「全量改动」的临时态停留数秒，表现为整屏红绿闪烁；
  // legacy 约 300ms 即给出正确 diff，代价是不检测块移动，对本工具足够。
  const editorOptions = useMemo<editor.IDiffEditorOptions>(() => {
    return { originalEditable: true, readOnly: false, diffAlgorithm: "legacy" };
  }, []);

  const handleLanguageChange = (value: string) => {
    if (value === AUTO_LANGUAGE) {
      // 解除锁定，交给下面那个 effect 重新判定
      setLanguageLocked(false);
      return;
    }
    setLanguage(value);
    setLanguageLocked(true);
  };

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

    // Tailwind 的 @theme/@apply 规则 monaco 不认识，关掉 CSS 语法校验只保留着色
    monaco.css.cssDefaults.setDiagnosticsOptions({ validate: false });
    markReady();
  };

  return (
    <ToolPage size="wide" fill className="gap-3" title="Diff 对比" description="左右对比两段代码，可自动识别语言">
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
          <DiffEditor
            language={language}
            onMount={onMount}
            loading={<EditorLoading variant="light" />}
            options={editorOptions}
          />
        </div>
      </div>
    </ToolPage>
  );
};
