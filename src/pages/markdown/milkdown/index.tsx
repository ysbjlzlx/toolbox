import { Crepe } from "@milkdown/crepe";
import { type FC, useEffect, useRef } from "react";

import { ToolPage } from "@/components/ToolPage";

import "@milkdown/crepe/theme/common/style.css";
// We have some themes for you to choose
import "@milkdown/crepe/theme/frame.css";

export const Component: FC = () => {
  const editorRef = useRef<HTMLDivElement>(null);
  const crepeRef = useRef<Crepe>(undefined);

  useEffect(() => {
    crepeRef.current = new Crepe({
      root: editorRef.current,
      defaultValue: "Hello, Milkdown!",
    });

    void crepeRef.current.create();

    return () => {
      // To destroy the editor
      crepeRef.current?.destroy();
    };
  }, []);

  return (
    <ToolPage size="wide" fill title="Milkdown" description="所见即所得 Markdown，输入即时渲染">
      <div className="min-h-0 flex-1 overflow-auto rounded-lg border">
        <div ref={editorRef} className="min-h-full" />
      </div>
    </ToolPage>
  );
};
