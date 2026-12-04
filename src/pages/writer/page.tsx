import Quill from "quill";
import type { FC } from "react";
import { useCallback, useRef, useState } from "react";
import CopyTextButton from "@/components/CopyTextButton";
import PageContainer from "@/components/PageContainer";
import { Card, CardContent } from "@/components/ui/card";

import "quill/dist/quill.snow.css";

export const Component: FC = () => {
  const [value, setValue] = useState<string>("");
  const initedRef = useRef<boolean>(false);

  const quillRef = useCallback((node: HTMLElement | null) => {
    // React 严格模式会重复执行 ref 回调，避免在同一节点上重复挂载 Quill
    if (!node || initedRef.current) {
      return;
    }
    initedRef.current = true;

    const quill = new Quill(node, {
      modules: {
        toolbar: true,
      },
      theme: "snow",
    });
    setValue(quill.getSemanticHTML());
    quill.on("text-change", () => {
      setValue(quill.getSemanticHTML());
    });
  }, []);

  return (
    <PageContainer size="wide" className="overflow-hidden">
      <Card className="shrink-0">
        <CardContent className="flex items-center justify-between gap-3">
          <p className="text-muted-foreground text-sm">在下方编辑，复制的是语义化 HTML</p>
          <CopyTextButton text={value} icon={false}>
            复制源码
          </CopyTextButton>
        </CardContent>
      </Card>
      <div ref={quillRef} className="min-h-0 flex-1 overflow-auto rounded-lg border bg-white">
        <h2>Demo Content</h2>
        <p>
          Preset build with <code>snow</code> theme, and some common formats.
        </p>
      </div>
    </PageContainer>
  );
};
