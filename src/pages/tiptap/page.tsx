import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import Highlight from "@tiptap/extension-highlight";
import subscript from "@tiptap/extension-subscript";
import superscript from "@tiptap/extension-superscript";
import type { Editor } from "@tiptap/react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import css from "highlight.js/lib/languages/css";
import json from "highlight.js/lib/languages/json";
import xml from "highlight.js/lib/languages/xml";
import { common, createLowlight } from "lowlight";
import type { FC, ReactNode } from "react";
import { useCallback, useMemo } from "react";
import { useCopyToClipboard } from "usehooks-ts";

import PageContainer from "@/components/PageContainer";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Icon, type IconName } from "@/components/ui/Icon.tsx";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

import "highlight.js/styles/github.min.css";

/** 工具栏按钮统一形态：32px 方块、小圆角，选中为实心反色 */
const toolButtonClass = "rounded-md";
const activeClass = "bg-foreground text-background hover:bg-foreground/90 hover:text-background";

interface ToolButtonProps {
  active?: boolean;
  label: string;
  icon?: IconName;
  children?: ReactNode;
  onClick: () => void;
}

const ToolButton = ({ active = false, label, icon, children, onClick }: ToolButtonProps) => (
  <Tooltip>
    <TooltipTrigger
      render={
        <Button
          size="icon-sm"
          variant="ghost"
          className={active ? `${toolButtonClass} ${activeClass}` : toolButtonClass}
          aria-label={label}
          aria-pressed={active}
          onClick={onClick}
        />
      }
    >
      {icon ? <Icon name={icon} className="size-4" /> : children}
    </TooltipTrigger>
    <TooltipContent>{label}</TooltipContent>
  </Tooltip>
);

/** 纯文字按钮（H1/H2/H3）的排版：与图标视觉重量对齐 */
const HeadingLabel = ({ level }: { level: number }) => (
  <span className="text-[11px] font-semibold tracking-tight">{`H${level}`}</span>
);

const Divider = () => <div className="bg-border mx-1 h-4 w-px shrink-0" />;

const MenuBar = ({ editor }: { editor: Editor | null }) => {
  const [, copy] = useCopyToClipboard();

  const setLink = useCallback(() => {
    if (!editor) {
      return;
    }
    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("URL", previousUrl);

    if (url === null) {
      return;
    }

    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }

    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  }, [editor]);

  if (!editor) {
    return null;
  }

  const headingActive =
    editor.isActive("heading", { level: 4 }) ||
    editor.isActive("heading", { level: 5 }) ||
    editor.isActive("heading", { level: 6 });

  return (
    <div className="bg-muted/40 flex items-start gap-2 border-b px-2 py-1.5">
      <div className="flex flex-1 items-center gap-0.5 overflow-x-auto [scrollbar-width:none] sm:flex-wrap sm:overflow-x-visible">
        <ToolButton
          label="正文"
          icon="Pilcrow"
          active={editor.isActive("paragraph")}
          onClick={() => editor.chain().focus().setParagraph().run()}
        />
        {[1, 2, 3].map((level) => (
          <ToolButton
            key={level}
            label={`${level} 级标题`}
            active={editor.isActive("heading", { level })}
            onClick={() =>
              editor
                .chain()
                .focus()
                .toggleHeading({ level: level as 1 | 2 | 3 })
                .run()
            }
          >
            <HeadingLabel level={level} />
          </ToolButton>
        ))}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                size="icon-sm"
                variant="ghost"
                className={headingActive ? `${toolButtonClass} ${activeClass}` : toolButtonClass}
                aria-label="更多标题"
              >
                <Icon name="ChevronDown" className="size-4" />
              </Button>
            }
          />
          <DropdownMenuContent align="start">
            {[4, 5, 6].map((level) => (
              <DropdownMenuItem
                key={level}
                onClick={() =>
                  editor
                    .chain()
                    .focus()
                    .toggleHeading({ level: level as 4 | 5 | 6 })
                    .run()
                }
              >
                {`H${level}`}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <Divider />

        <ToolButton
          label="加粗"
          icon="LetterB"
          active={editor.isActive("bold")}
          onClick={() => editor.chain().focus().toggleBold().run()}
        />
        <ToolButton
          label="斜体"
          icon="Italic"
          active={editor.isActive("italic")}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        />
        <ToolButton
          label="下划线"
          icon="Underline"
          active={editor.isActive("underline")}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        />
        <ToolButton
          label="删除线"
          icon="Strikethrough"
          active={editor.isActive("strike")}
          onClick={() => editor.chain().focus().toggleStrike().run()}
        />
        <ToolButton
          label="高亮"
          icon="Highlighter"
          active={editor.isActive("highlight")}
          onClick={() => editor.chain().focus().toggleHighlight().run()}
        />
        <ToolButton
          label="行内代码"
          icon="Code"
          active={editor.isActive("code")}
          onClick={() => editor.chain().focus().toggleCode().run()}
        />

        <Divider />

        <ToolButton
          label="上标"
          icon="Superscript"
          active={editor.isActive("superscript")}
          onClick={() => editor.chain().focus().toggleSuperscript().run()}
        />
        <ToolButton
          label="下标"
          icon="Subscript"
          active={editor.isActive("subscript")}
          onClick={() => editor.chain().focus().toggleSubscript().run()}
        />
        <ToolButton label="链接" icon="Link" active={editor.isActive("link")} onClick={setLink} />

        <Divider />

        <ToolButton
          label="无序列表"
          icon="List"
          active={editor.isActive("bulletList")}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        />
        <ToolButton
          label="有序列表"
          icon="ListOrdered"
          active={editor.isActive("orderedList")}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        />
        <ToolButton
          label="引用"
          icon="Quote"
          active={editor.isActive("blockquote")}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
        />
        <ToolButton
          label="代码块"
          icon="CodeXml"
          active={editor.isActive("codeBlock")}
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
        />
      </div>

      <div className="shrink-0 self-center border-l pl-2">
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                size="sm"
                variant="outline"
                className="rounded-md"
                aria-label="复制 HTML 源码"
                onClick={() => {
                  copy(editor.getHTML());
                }}
              />
            }
          >
            <Icon name="Copy" className="size-3.5" />
            <span className="hidden sm:inline">复制 HTML</span>
          </TooltipTrigger>
          <TooltipContent>复制 HTML 源码</TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
};

const content = `
  <h2>
    Hi there,
  </h2>
  <p>
    this is a <em>basic</em> example of <strong>tiptap</strong>. Sure, there are all kind of basic text styles you’d
    probably expect from a text editor. But wait until you see the lists:
  </p>
  <ul>
    <li>
      That’s a bullet list with one …
    </li>
    <li>
      … or two list items.
    </li>
  </ul>
  <p>
    Isn’t that great? And all of that is editable. But wait, there’s more. Let’s try a code block:
  </p>
  <pre><code class="language-css">body {
    display: none;
  }</code></pre>
  <p>
    <u>I know</u>, I know, this is impressive. It’s only the tip of the iceberg though. Give it a try and click a little bit
    around. Don’t forget to check the other examples too.
  </p>
  <blockquote>
    Wow, that’s amazing. Good work, boy! 👏
    <br/>
    — Mom
  </blockquote>
`;

export const Component: FC = () => {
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
    editorProps: {
      attributes: {
        class: "prose prose-base dark:prose-invert focus:outline-none max-w-full",
      },
    },
  });

  return (
    <PageContainer size="wide" className="overflow-hidden">
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border">
        <MenuBar editor={editor} />
        <div className="min-h-0 flex-1 overflow-auto">
          <EditorContent editor={editor} className="px-4 py-3" />
        </div>
      </div>
    </PageContainer>
  );
};
