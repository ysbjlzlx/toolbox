import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import Highlight from "@tiptap/extension-highlight";
import subscript from "@tiptap/extension-subscript";
import superscript from "@tiptap/extension-superscript";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import css from "highlight.js/lib/languages/css";
import json from "highlight.js/lib/languages/json";
import xml from "highlight.js/lib/languages/xml";
import { common, createLowlight } from "lowlight";
import { useMemo } from "react";

import { MenuBar } from "./menu-bar";
import { cn } from "./ui/cn";

import "highlight.js/styles/github.min.css";

export interface TiptapEditorProps {
  /** 初始 HTML 内容，仅首次挂载生效 */
  content?: string;
  editable?: boolean;
  className?: string;
}

export function TiptapEditor({ content = "", editable = true, className }: TiptapEditorProps) {
  const lowlight = useMemo(() => {
    const instance = createLowlight(common);
    instance.register({ json, css, xml });
    return instance;
  }, []);

  const extensions = useMemo(
    () => [
      StarterKit.configure({
        bulletList: { keepMarks: true, keepAttributes: false },
        orderedList: { keepMarks: true, keepAttributes: false },
        codeBlock: false,
        link: { openOnClick: false },
      }),
      Highlight.configure({ HTMLAttributes: { class: "bg-yellow-500" } }),
      superscript,
      subscript,
      CodeBlockLowlight.configure({ lowlight, defaultLanguage: "plaintext" }),
    ],
    [lowlight],
  );

  const editor = useEditor({
    extensions,
    content,
    editable,
    editorProps: {
      attributes: {
        class: "prose prose-base dark:prose-invert focus:outline-none max-w-full",
      },
    },
  });

  return (
    <div className={cn("flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border", className)}>
      <MenuBar editor={editor} />
      <div className="min-h-0 flex-1 overflow-auto">
        <EditorContent editor={editor} className="px-4 py-3" />
      </div>
    </div>
  );
}
