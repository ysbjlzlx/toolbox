import {
  AdmonitionDirectiveDescriptor,
  BlockTypeSelect,
  BoldItalicUnderlineToggles,
  CodeToggle,
  CreateLink,
  codeBlockPlugin,
  codeMirrorPlugin,
  DiffSourceToggleWrapper,
  diffSourcePlugin,
  directivesPlugin,
  headingsPlugin,
  InsertAdmonition,
  InsertCodeBlock,
  InsertImage,
  InsertTable,
  InsertThematicBreak,
  imagePlugin,
  ListsToggle,
  linkDialogPlugin,
  linkPlugin,
  listsPlugin,
  MDXEditor,
  type MDXEditorMethods,
  markdownShortcutPlugin,
  quotePlugin,
  Separator,
  StrikeThroughSupSubToggles,
  tablePlugin,
  thematicBreakPlugin,
  toolbarPlugin,
  UndoRedo,
} from "@mdxeditor/editor";
import { type FC, useRef } from "react";
import { useCopyToClipboard } from "usehooks-ts";

import PageContainer from "@/components/PageContainer";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";

import "@mdxeditor/editor/style.css";

export const Component: FC = () => {
  const editorRef = useRef<MDXEditorMethods>(null);
  const [, copyToClipboard] = useCopyToClipboard();
  const plugins = [
    headingsPlugin(),
    listsPlugin(),
    linkPlugin(),
    linkDialogPlugin(),
    quotePlugin(),
    markdownShortcutPlugin(),
    imagePlugin(),
    tablePlugin(),
    thematicBreakPlugin(),
    codeBlockPlugin({ defaultCodeBlockLanguage: "txt" }),
    codeMirrorPlugin({
      codeBlockLanguages: { js: "JavaScript", css: "CSS", json: "JSON", txt: "TEXT", tsx: "TypeScript" },
    }),
    directivesPlugin({ directiveDescriptors: [AdmonitionDirectiveDescriptor] }),
    diffSourcePlugin({ viewMode: "rich-text" }),
    toolbarPlugin({
      toolbarClassName: "my-classname",
      toolbarContents: () => (
        <>
          <DiffSourceToggleWrapper options={["rich-text", "source"]}>
            <UndoRedo />
            <Separator />
            <BoldItalicUnderlineToggles />
            <CodeToggle />
            <Separator />
            <StrikeThroughSupSubToggles />
            <Separator />
            <ListsToggle />
            <Separator />
            <BlockTypeSelect />
            <Separator />
            <CreateLink />
            <InsertImage />
            <Separator />
            <InsertTable />
            <InsertThematicBreak />
            <Separator />
            <InsertCodeBlock />
            <Separator />
            <InsertAdmonition />
            <Separator />
          </DiffSourceToggleWrapper>
        </>
      ),
    }),
  ];
  return (
    <PageContainer>
      <Card>
        <CardHeader>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => {
                const markdown = editorRef.current?.getMarkdown() ?? "";
                editorRef.current?.setMarkdown(`${markdown}\n\n**新的 Markdown 文本**`);
              }}
            >
              追加示例文本
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                const markdown = editorRef.current?.getMarkdown();
                if (markdown) {
                  copyToClipboard(markdown);
                }
              }}
            >
              复制 Markdown
            </Button>
          </div>
        </CardHeader>

        <MDXEditor
          ref={editorRef}
          contentEditableClassName="prose max-full"
          markdown="# Hello world"
          plugins={plugins}
        />
      </Card>
    </PageContainer>
  );
};
