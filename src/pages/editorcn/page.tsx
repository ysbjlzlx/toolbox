import { RichTextEditorPreset } from "@workspace/rich-text-editor";
import type { FC } from "react";

import { ToolPage } from "@/components/ToolPage";

import "@workspace/rich-text-editor/style.css";

export const Component: FC = () => {
  return (
    <ToolPage size="wide" fill title="editorcn 编辑器" description="对齐、字体颜色、高亮与字数统计">
      <RichTextEditorPreset placeholder="请输入……" />
    </ToolPage>
  );
};
