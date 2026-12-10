import { RichTextEditorPreset } from "@workspace/rich-text-editor";
import type { FC } from "react";

import PageContainer from "@/components/PageContainer";

import "@workspace/rich-text-editor/style.css";

export const Component: FC = () => {
  return (
    <PageContainer size="wide" fill>
      <RichTextEditorPreset placeholder="请输入……" />
    </PageContainer>
  );
};
