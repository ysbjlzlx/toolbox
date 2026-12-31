import { $createCodeNode, $isCodeNode, CodeNode } from "@lexical/code";
import { $createLinkNode, $isLinkNode, LinkNode, TOGGLE_LINK_COMMAND } from "@lexical/link";
import {
  $createListItemNode,
  $createListNode,
  $isListNode,
  INSERT_ORDERED_LIST_COMMAND,
  INSERT_UNORDERED_LIST_COMMAND,
  ListItemNode,
  ListNode,
  REMOVE_LIST_COMMAND,
} from "@lexical/list";
import { LexicalComposer, type InitialConfigType } from "@lexical/react/LexicalComposer";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { LinkPlugin } from "@lexical/react/LexicalLinkPlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import {
  $createHeadingNode,
  $createQuoteNode,
  $isHeadingNode,
  $isQuoteNode,
  HeadingNode,
  QuoteNode,
} from "@lexical/rich-text";
import { cn } from "@workspace/ui/lib/utils";
import {
  $createParagraphNode,
  $createTextNode,
  $getRoot,
  $getSelection,
  $isRangeSelection,
  CAN_REDO_COMMAND,
  CAN_UNDO_COMMAND,
  COMMAND_PRIORITY_EDITOR,
  FORMAT_TEXT_COMMAND,
  REDO_COMMAND,
  SELECTION_CHANGE_COMMAND,
  UNDO_COMMAND,
} from "lexical";
import type { EditorState, EditorThemeClasses, LexicalNode } from "lexical";
import {
  Bold,
  Check,
  Code,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Quote,
  Redo2,
  SquareCode,
  Strikethrough,
  Underline,
  Undo2,
  X,
} from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { FC, FormEvent, ReactNode } from "react";

const LINK_ATTRIBUTES = {
  rel: "noopener noreferrer",
  target: "_blank",
} as const;

const EDITOR_THEME: EditorThemeClasses = {
  root: "outline-none",
  paragraph: "my-1.5",
  heading: {
    h1: "mt-2 mb-3 text-3xl font-semibold tracking-tight",
    h2: "mt-6 mb-2 text-2xl font-semibold tracking-tight",
  },
  text: {
    bold: "font-semibold",
    italic: "italic",
    strikethrough: "line-through",
    underline: "underline underline-offset-4",
    code: "rounded-md border border-neutral-200 bg-neutral-100 px-1.5 py-0.5 font-mono text-[0.85em]",
  },
  list: {
    ul: "my-3 list-disc space-y-1 pl-5",
    ol: "my-3 list-decimal space-y-1 pl-5",
    listitem: "my-0.5",
    nested: {
      list: "my-1",
    },
  },
  quote: "my-3 border-l-2 border-neutral-300 pl-4 text-neutral-500",
  code: "my-4 block overflow-x-auto rounded-xl bg-neutral-950 p-4 font-mono text-xs leading-6 whitespace-pre-wrap text-neutral-100",
  link: "cursor-pointer text-neutral-950 underline decoration-neutral-400 underline-offset-4",
};

type BlockType = "paragraph" | "h1" | "h2" | "quote" | "code" | "bullet" | "number";

type ToolbarState = {
  bold: boolean;
  italic: boolean;
  underline: boolean;
  strikethrough: boolean;
  code: boolean;
  block: BlockType;
  linkUrl: string | null;
};

const EMPTY_TOOLBAR_STATE: ToolbarState = {
  bold: false,
  italic: false,
  underline: false,
  strikethrough: false,
  code: false,
  block: "paragraph",
  linkUrl: null,
};

type EditorSnapshot = {
  json: string;
  characters: number;
};

const isSameToolbarState = (a: ToolbarState, b: ToolbarState) =>
  a.bold === b.bold &&
  a.italic === b.italic &&
  a.underline === b.underline &&
  a.strikethrough === b.strikethrough &&
  a.code === b.code &&
  a.block === b.block &&
  a.linkUrl === b.linkUrl;

const findLinkAncestor = (node: LexicalNode): LinkNode | null => {
  let current: LexicalNode | null = node;
  while (current) {
    if ($isLinkNode(current)) {
      return current;
    }
    current = current.getParent();
  }
  return null;
};

const collectToolbarState = (): ToolbarState => {
  const selection = $getSelection();
  if (!$isRangeSelection(selection)) {
    return EMPTY_TOOLBAR_STATE;
  }

  const anchorNode = selection.anchor.getNode();
  const link = findLinkAncestor(anchorNode);
  const top = anchorNode.getTopLevelElement();

  let block: BlockType = "paragraph";
  if (top) {
    if ($isHeadingNode(top)) {
      const tag = top.getTag();
      if (tag === "h1" || tag === "h2") {
        block = tag;
      }
    } else if ($isQuoteNode(top)) {
      block = "quote";
    } else if ($isCodeNode(top)) {
      block = "code";
    } else if ($isListNode(top)) {
      block = top.getListType() === "number" ? "number" : "bullet";
    }
  }

  return {
    bold: selection.hasFormat("bold"),
    italic: selection.hasFormat("italic"),
    underline: selection.hasFormat("underline"),
    strikethrough: selection.hasFormat("strikethrough"),
    code: selection.hasFormat("code"),
    block,
    linkUrl: link ? link.getURL() : null,
  };
};

const normalizeUrl = (raw: string) => {
  const value = raw.trim();
  if (!value) {
    return null;
  }
  if (/^(https?:|mailto:)/i.test(value)) {
    return value;
  }
  return `https://${value}`;
};

const populateInitialContent = () => {
  const root = $getRoot();

  const heading = $createHeadingNode("h1");
  heading.append($createTextNode("Lexical 富文本编辑器"));

  const intro = $createParagraphNode();
  const accent = $createTextNode("Lexical 0.54");
  accent.toggleFormat("bold");
  const link = $createLinkNode("https://lexical.dev", LINK_ATTRIBUTES);
  link.append($createTextNode("lexical.dev"));
  intro.append(
    $createTextNode("这是运行在 Toolbox /playground 的独立演示，用于评估 "),
    accent,
    $createTextNode(" 的编辑体验与接入成本，不影响现有 Tiptap 编辑器。官方文档："),
    link,
    $createTextNode("。"),
  );

  const quote = $createQuoteNode();
  quote.append($createTextNode("节点化模型 · 插件组合 · 可控的状态序列化"));

  const list = $createListNode("bullet");
  for (const text of [
    "格式：粗体、斜体、下划线、删除线、行内代码",
    "块级：一级 / 二级标题、引用、无序 / 有序列表、代码块",
    "链接：选中文本后点击链接按钮即可包装，支持修改与移除",
  ]) {
    const item = $createListItemNode();
    item.append($createTextNode(text));
    list.append(item);
  }

  const code = $createCodeNode();
  code.append(
    $createTextNode(
      'const editor = createEditor({\n  namespace: "LexicalPlayground",\n  nodes: [HeadingNode, QuoteNode, ListNode, ListItemNode, CodeNode, LinkNode],\n});',
    ),
  );

  root.append(heading, intro, quote, list, code);
};

const initialConfig: InitialConfigType = {
  namespace: "LexicalPlayground",
  theme: EDITOR_THEME,
  nodes: [HeadingNode, QuoteNode, ListNode, ListItemNode, CodeNode, LinkNode],
  editorState: () => {
    populateInitialContent();
  },
  onError: (error) => {
    console.error(error);
  },
};

const ToolGroup: FC<{ children: ReactNode }> = ({ children }) => (
  <div className="flex items-center gap-0.5 rounded-full border border-neutral-200 bg-white p-1">{children}</div>
);

const ToolButton: FC<{
  active?: boolean;
  disabled?: boolean;
  label: string;
  onClick: () => void;
  children: ReactNode;
}> = ({ active, disabled, label, onClick, children }) => (
  <button
    type="button"
    aria-label={label}
    aria-pressed={active}
    disabled={disabled}
    title={label}
    onMouseDown={(event) => event.preventDefault()}
    onClick={onClick}
    className={cn(
      "flex size-8 items-center justify-center rounded-full text-neutral-500 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-30",
      active ? "bg-neutral-950 text-white hover:bg-neutral-900" : "hover:bg-neutral-100 hover:text-neutral-950",
    )}
  >
    {children}
  </button>
);

const ToolbarPlugin: FC = () => {
  const [editor] = useLexicalComposerContext();
  const [toolbar, setToolbar] = useState<ToolbarState>(EMPTY_TOOLBAR_STATE);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const [linkOpen, setLinkOpen] = useState(false);
  const [linkValue, setLinkValue] = useState("");
  const linkInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const applyState = (editorState: EditorState) => {
      editorState.read(() => {
        const next = collectToolbarState();
        setToolbar((prev) => (isSameToolbarState(prev, next) ? prev : next));
      });
    };

    const unregisterUpdate = editor.registerUpdateListener(({ editorState }) => applyState(editorState));
    const unregisterSelection = editor.registerCommand(
      SELECTION_CHANGE_COMMAND,
      () => {
        const next = collectToolbarState();
        setToolbar((prev) => (isSameToolbarState(prev, next) ? prev : next));
        return false;
      },
      COMMAND_PRIORITY_EDITOR,
    );
    const unregisterUndo = editor.registerCommand(
      CAN_UNDO_COMMAND,
      (payload) => {
        setCanUndo(payload);
        return false;
      },
      COMMAND_PRIORITY_EDITOR,
    );
    const unregisterRedo = editor.registerCommand(
      CAN_REDO_COMMAND,
      (payload) => {
        setCanRedo(payload);
        return false;
      },
      COMMAND_PRIORITY_EDITOR,
    );

    return () => {
      unregisterUpdate();
      unregisterSelection();
      unregisterUndo();
      unregisterRedo();
    };
  }, [editor]);

  useEffect(() => {
    if (linkOpen) {
      linkInputRef.current?.focus();
    }
  }, [linkOpen]);

  const formatText = (formatType: "bold" | "italic" | "underline" | "strikethrough" | "code") => {
    editor.dispatchCommand(FORMAT_TEXT_COMMAND, formatType);
    editor.focus();
  };

  const toggleBlock = (target: "h1" | "h2" | "quote" | "code") => {
    editor.update(() => {
      const selection = $getSelection();
      if (!$isRangeSelection(selection)) {
        return;
      }
      const top = selection.anchor.getNode().getTopLevelElement();
      if (!top || $isListNode(top)) {
        return;
      }

      const isActive =
        (target === "quote" && $isQuoteNode(top)) ||
        (target === "code" && $isCodeNode(top)) ||
        ((target === "h1" || target === "h2") && $isHeadingNode(top) && top.getTag() === target);

      const next = isActive
        ? $createParagraphNode()
        : target === "quote"
          ? $createQuoteNode()
          : target === "code"
            ? $createCodeNode()
            : $createHeadingNode(target);

      next.append(...top.getChildren());
      top.replace(next);
      next.selectEnd();
    });
    editor.focus();
  };

  const toggleList = (type: "bullet" | "number") => {
    if (toolbar.block === type) {
      editor.dispatchCommand(REMOVE_LIST_COMMAND, undefined);
    } else if (type === "bullet") {
      editor.dispatchCommand(INSERT_UNORDERED_LIST_COMMAND, undefined);
    } else {
      editor.dispatchCommand(INSERT_ORDERED_LIST_COMMAND, undefined);
    }
    editor.focus();
  };

  const openLinkEditor = () => {
    setLinkValue(toolbar.linkUrl ?? "");
    setLinkOpen(true);
  };

  const applyLink = (url: string) => {
    let state: { inLink: boolean; collapsed: boolean } = { inLink: false, collapsed: true };
    editor.getEditorState().read(() => {
      const selection = $getSelection();
      if (!$isRangeSelection(selection)) {
        return;
      }
      const anchorNode = selection.anchor.getNode();
      state = {
        inLink: findLinkAncestor(anchorNode) !== null,
        collapsed: selection.isCollapsed(),
      };
    });

    if (state.inLink && state.collapsed) {
      editor.update(() => {
        const selection = $getSelection();
        if (!$isRangeSelection(selection)) {
          return;
        }
        const link = findLinkAncestor(selection.anchor.getNode());
        link?.setURL(url);
      });
    } else if (state.inLink || !state.collapsed) {
      editor.dispatchCommand(TOGGLE_LINK_COMMAND, url);
    } else {
      editor.update(() => {
        const selection = $getSelection();
        if (!$isRangeSelection(selection)) {
          return;
        }
        const link = $createLinkNode(url, LINK_ATTRIBUTES);
        link.append($createTextNode(url));
        selection.insertNodes([link]);
      });
    }
  };

  const submitLink = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const url = normalizeUrl(linkValue);
    if (url) {
      applyLink(url);
    }
    setLinkOpen(false);
    editor.focus();
  };

  const removeLink = () => {
    editor.dispatchCommand(TOGGLE_LINK_COMMAND, null);
    setLinkOpen(false);
    editor.focus();
  };

  const cancelLink = () => {
    setLinkOpen(false);
    editor.focus();
  };

  return (
    <div className="border-b border-neutral-200">
      <div className="flex flex-wrap items-center gap-2 px-4 py-3">
        <ToolGroup>
          <ToolButton active={toolbar.bold} label="粗体" onClick={() => formatText("bold")}>
            <Bold className="size-4" />
          </ToolButton>
          <ToolButton active={toolbar.italic} label="斜体" onClick={() => formatText("italic")}>
            <Italic className="size-4" />
          </ToolButton>
          <ToolButton active={toolbar.underline} label="下划线" onClick={() => formatText("underline")}>
            <Underline className="size-4" />
          </ToolButton>
          <ToolButton active={toolbar.strikethrough} label="删除线" onClick={() => formatText("strikethrough")}>
            <Strikethrough className="size-4" />
          </ToolButton>
          <ToolButton active={toolbar.code} label="行内代码" onClick={() => formatText("code")}>
            <Code className="size-4" />
          </ToolButton>
        </ToolGroup>

        <ToolGroup>
          <ToolButton active={toolbar.block === "h1"} label="一级标题" onClick={() => toggleBlock("h1")}>
            <span className="text-xs font-semibold">H1</span>
          </ToolButton>
          <ToolButton active={toolbar.block === "h2"} label="二级标题" onClick={() => toggleBlock("h2")}>
            <span className="text-xs font-semibold">H2</span>
          </ToolButton>
          <ToolButton active={toolbar.block === "quote"} label="引用" onClick={() => toggleBlock("quote")}>
            <Quote className="size-4" />
          </ToolButton>
          <ToolButton active={toolbar.block === "bullet"} label="无序列表" onClick={() => toggleList("bullet")}>
            <List className="size-4" />
          </ToolButton>
          <ToolButton active={toolbar.block === "number"} label="有序列表" onClick={() => toggleList("number")}>
            <ListOrdered className="size-4" />
          </ToolButton>
          <ToolButton active={toolbar.block === "code"} label="代码块" onClick={() => toggleBlock("code")}>
            <SquareCode className="size-4" />
          </ToolButton>
        </ToolGroup>

        <ToolGroup>
          <ToolButton active={toolbar.linkUrl !== null} label="链接" onClick={openLinkEditor}>
            <LinkIcon className="size-4" />
          </ToolButton>
        </ToolGroup>

        <div className="flex items-center gap-2 sm:ml-auto">
          <ToolGroup>
            <ToolButton
              disabled={!canUndo}
              label="撤销"
              onClick={() => editor.dispatchCommand(UNDO_COMMAND, undefined)}
            >
              <Undo2 className="size-4" />
            </ToolButton>
            <ToolButton
              disabled={!canRedo}
              label="重做"
              onClick={() => editor.dispatchCommand(REDO_COMMAND, undefined)}
            >
              <Redo2 className="size-4" />
            </ToolButton>
          </ToolGroup>
        </div>
      </div>

      {linkOpen && (
        <form
          onSubmit={submitLink}
          className="flex flex-wrap items-center gap-2 border-t border-neutral-200 bg-neutral-50 px-4 py-2.5"
        >
          <LinkIcon className="size-4 shrink-0 text-neutral-400" />
          <input
            ref={linkInputRef}
            value={linkValue}
            onChange={(event) => setLinkValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                cancelLink();
              }
            }}
            placeholder="https://example.com"
            aria-label="链接地址"
            className="h-8 min-w-0 flex-1 rounded-full border border-neutral-200 bg-white px-3 text-sm outline-none placeholder:text-neutral-400 focus:border-neutral-900"
          />
          <button
            type="submit"
            className="inline-flex h-8 items-center gap-1 rounded-full bg-neutral-950 px-3.5 text-xs font-medium text-white transition-colors hover:bg-neutral-800"
          >
            <Check className="size-3.5" />
            应用
          </button>
          {toolbar.linkUrl !== null && (
            <button
              type="button"
              onClick={removeLink}
              className="inline-flex h-8 items-center rounded-full border border-neutral-200 bg-white px-3.5 text-xs font-medium text-neutral-600 transition-colors hover:border-neutral-900 hover:text-neutral-950"
            >
              移除
            </button>
          )}
          <button
            type="button"
            aria-label="取消"
            onClick={cancelLink}
            className="inline-flex size-8 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
          >
            <X className="size-4" />
          </button>
        </form>
      )}
    </div>
  );
};

const StatePreviewPlugin: FC<{ onChange: (snapshot: EditorSnapshot) => void }> = ({ onChange }) => {
  const [editor] = useLexicalComposerContext();

  useLayoutEffect(
    () =>
      editor.registerUpdateListener(({ editorState }) => {
        editorState.read(() => {
          const characters = $getRoot().getTextContent().length;
          onChange({
            json: JSON.stringify(editorState.toJSON(), null, 2),
            characters,
          });
        });
      }),
    [editor, onChange],
  );

  return null;
};

const EditorShell: FC = () => {
  const [snapshot, setSnapshot] = useState<EditorSnapshot | null>(null);

  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-950">
      <header className="border-b border-neutral-200">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-2 text-sm font-medium tracking-tight">
            <span className="flex size-6 items-center justify-center rounded-full bg-neutral-950 text-[11px] font-semibold text-white">
              L
            </span>
            Toolbox · Playground
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden rounded-full border border-neutral-200 px-3 py-1 text-xs text-neutral-500 sm:inline-flex">
              Lexical 0.54.0
            </span>
            <span className="rounded-full bg-neutral-950 px-3 py-1 text-xs font-medium text-white">独立演示</span>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 py-8 sm:px-8 sm:py-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.18em] text-neutral-400 uppercase">Editor Evaluation</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Lexical 富文本编辑器</h1>
          <p className="mt-3 text-sm leading-6 text-neutral-500">
            用于评估 Lexical 的编辑体验与接入成本，不影响现有 Tiptap
            编辑器。内容仅保存在当前页面内存中，刷新即重置；旁边实时展示 Lexical 序列化状态。
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
          <section className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <LexicalComposer initialConfig={initialConfig}>
              <ToolbarPlugin />
              <div className="relative min-h-[420px] px-5 py-6 sm:px-7">
                <RichTextPlugin
                  contentEditable={
                    <ContentEditable
                      aria-label="富文本编辑器"
                      className="min-h-[360px] outline-none"
                      data-testid="lexical-editor"
                    />
                  }
                  placeholder={
                    <div className="pointer-events-none absolute top-6 left-5 text-[15px] text-neutral-400 select-none sm:left-7">
                      开始输入…
                    </div>
                  }
                  ErrorBoundary={LexicalErrorBoundary}
                />
                <HistoryPlugin />
                <ListPlugin />
                <LinkPlugin attributes={LINK_ATTRIBUTES} />
                <StatePreviewPlugin onChange={setSnapshot} />
              </div>
              <div className="flex items-center justify-between border-t border-neutral-200 px-5 py-3 text-xs text-neutral-400 sm:px-7">
                <span>纯前端演示 · 内容仅保存在内存</span>
                <span className="tabular-nums">{snapshot?.characters ?? 0} 字符</span>
              </div>
            </LexicalComposer>
          </section>

          <aside className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 lg:sticky lg:top-6">
            <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-3">
              <span className="text-xs font-medium text-neutral-950">Lexical State</span>
              <span className="flex items-center gap-1.5 text-[11px] text-neutral-400">
                <span className="size-1.5 rounded-full bg-neutral-950" />
                实时
              </span>
            </div>
            <pre className="max-h-[360px] overflow-auto p-4 font-mono text-[11px] leading-5 text-neutral-600 lg:max-h-[560px]">
              {snapshot?.json ?? "{}"}
            </pre>
          </aside>
        </div>
      </main>
    </div>
  );
};

export const Component: FC = () => <EditorShell />;
