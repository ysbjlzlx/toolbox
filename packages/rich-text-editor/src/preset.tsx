import type { Content, Extensions } from "@tiptap/core";
import { CharacterCount } from "@tiptap/extension-character-count";
import Color from "@tiptap/extension-color";
import Highlight from "@tiptap/extension-highlight";
import Placeholder from "@tiptap/extension-placeholder";
import TextAlign from "@tiptap/extension-text-align";
import { TextStyle } from "@tiptap/extension-text-style";
import type { UseEditorOptions } from "@tiptap/react";
import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import type { FC } from "react";

import { RichTextEditor } from "./components/editor";
import { Link } from "./components/editor/extensions";

export interface RichTextEditorPresetOptions extends Omit<UseEditorOptions, "content" | "extensions"> {
  /** 初始内容，默认空文档 */
  content?: Content;
  /** 空文档占位文案 */
  placeholder?: string;
  /** 追加或覆盖扩展，会拼在预设扩展之后 */
  extensions?: Extensions;
}

/**
 * 开箱即用的扩展组合：标题 / 列表 / 引用 / 链接 / 对齐 / 字体颜色 / 高亮 / 字数统计。
 * 消费方不再需要单独安装和配置任何 `@tiptap/*` 依赖，需要额外扩展时用 `extensions` 追加。
 */
export const createRichTextEditorExtensions = (placeholder = "请输入……"): Extensions => [
  StarterKit.configure({ heading: { levels: [1, 2, 3, 4, 5, 6] }, link: false }),
  TextAlign.configure({ types: ["heading", "paragraph"] }),
  Placeholder.configure({ placeholder }),
  CharacterCount,
  TextStyle,
  Link,
  Color,
  Highlight.configure({ multicolor: true }),
];

/** 带默认扩展的编辑器实例，返回 tiptap 的 `Editor` 对象 */
export const useRichTextEditorPreset = ({
  placeholder,
  extensions,
  content = "",
  ...rest
}: RichTextEditorPresetOptions = {}) =>
  useEditor({
    immediatelyRender: false,
    shouldRerenderOnTransaction: false,
    ...rest,
    content,
    extensions: [...createRichTextEditorExtensions(placeholder), ...(extensions ?? [])],
  });

export interface RichTextEditorPresetProps extends RichTextEditorPresetOptions {
  /** 传给外层容器的 className */
  className?: string;
  /** 是否显示底部字数统计，默认显示 */
  showWordCount?: boolean;
  /** 排版预设，默认 document */
  preset?: "document" | "block" | (string & Record<never, never>);
}

/**
 * 零配置的完整编辑器：自带工具栏、内容区与字数统计。
 * 只需 `<RichTextEditorPreset />` 即可使用。
 */
export const RichTextEditorPreset: FC<RichTextEditorPresetProps> = ({
  className,
  showWordCount = true,
  preset = "document",
  ...options
}) => {
  const editor = useRichTextEditorPreset(options);

  return (
    <RichTextEditor editor={editor} variant="default" preset={preset} className={className}>
      <RichTextEditor.Toolbar sticky>
        <RichTextEditor.ControlsGroup>
          <RichTextEditor.H1 />
          <RichTextEditor.H2 />
          <RichTextEditor.H3 />
        </RichTextEditor.ControlsGroup>

        <RichTextEditor.ControlsGroup>
          <RichTextEditor.Bold />
          <RichTextEditor.Italic />
          <RichTextEditor.Underline />
          <RichTextEditor.Strikethrough />
          <RichTextEditor.Highlight />
          <RichTextEditor.Code />
          <RichTextEditor.ClearFormatting />
        </RichTextEditor.ControlsGroup>

        <RichTextEditor.ControlsGroup>
          <RichTextEditor.BulletList />
          <RichTextEditor.OrderedList />
          <RichTextEditor.Blockquote />
          <RichTextEditor.Hr />
        </RichTextEditor.ControlsGroup>

        <RichTextEditor.ControlsGroup>
          <RichTextEditor.AlignLeft />
          <RichTextEditor.AlignCenter />
          <RichTextEditor.AlignRight />
        </RichTextEditor.ControlsGroup>

        <RichTextEditor.ControlsGroup>
          <RichTextEditor.Link />
          <RichTextEditor.Unlink />
        </RichTextEditor.ControlsGroup>

        <RichTextEditor.ControlsGroup>
          <RichTextEditor.Undo />
          <RichTextEditor.Redo />
        </RichTextEditor.ControlsGroup>
      </RichTextEditor.Toolbar>

      <RichTextEditor.Content />
      <RichTextEditor.BubbleMenu editor={editor} />
      <RichTextEditor.Footer showWordCount={showWordCount} />
    </RichTextEditor>
  );
};
