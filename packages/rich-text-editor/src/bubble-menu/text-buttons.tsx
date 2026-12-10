import type { Editor } from "@tiptap/react";
import { Bold, Code, Italic, Strikethrough, Underline } from "lucide-react";

import { RteButton, RteButtonGroup } from "../ui";
import { useEditorState, shallowEqual } from "./utils";

interface TextSelectorResult {
  isBold: boolean;
  isItalic: boolean;
  isUnderline: boolean;
  isStrike: boolean;
  isCode: boolean;
}

interface ToggleableChain {
  run(): boolean;
  toggleBold(): ToggleableChain;
  toggleCode(): ToggleableChain;
  toggleItalic(): ToggleableChain;
  toggleStrike(): ToggleableChain;
  toggleUnderline(): ToggleableChain;
}

const textItems = [
  {
    command: (e: Editor) => (e.chain().focus() as unknown as ToggleableChain).toggleBold().run(),
    icon: <Bold className="rte-editor-icon" />,
    isActive: (s: TextSelectorResult) => s.isBold,
    mark: "bold",
  },
  {
    command: (e: Editor) => (e.chain().focus() as unknown as ToggleableChain).toggleItalic().run(),
    icon: <Italic className="rte-editor-icon" />,
    isActive: (s: TextSelectorResult) => s.isItalic,
    mark: "italic",
  },
  {
    command: (e: Editor) => (e.chain().focus() as unknown as ToggleableChain).toggleUnderline().run(),
    icon: <Underline className="rte-editor-icon" />,
    isActive: (s: TextSelectorResult) => s.isUnderline,
    mark: "underline",
  },
  {
    command: (e: Editor) => (e.chain().focus() as unknown as ToggleableChain).toggleStrike().run(),
    icon: <Strikethrough className="rte-editor-icon" />,
    isActive: (s: TextSelectorResult) => s.isStrike,
    mark: "strike",
  },
  {
    command: (e: Editor) => (e.chain().focus() as unknown as ToggleableChain).toggleCode().run(),
    icon: <Code className="rte-editor-icon" />,
    isActive: (s: TextSelectorResult) => s.isCode,
    mark: "code",
  },
];

export const getTextItems = (editor: Editor) => textItems.filter((item) => Boolean(editor.schema.marks[item.mark]));

export const TextButtons = ({ editor }: { editor: Editor }) => {
  const editorState = useEditorState(
    editor,
    (ed) => ({
      isBold: ed.isActive("bold"),
      isCode: ed.isActive("code"),
      isItalic: ed.isActive("italic"),
      isStrike: ed.isActive("strike"),
      isUnderline: ed.isActive("underline"),
    }),
    shallowEqual,
  );

  return (
    <RteButtonGroup>
      {getTextItems(editor).map((item) => (
        <RteButton
          key={item.mark}
          active={item.isActive(editorState)}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => item.command(editor)}
        >
          {item.icon}
        </RteButton>
      ))}
    </RteButtonGroup>
  );
};
