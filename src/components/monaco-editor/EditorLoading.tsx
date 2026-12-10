import { Skeleton } from "@workspace/ui/components/skeleton";
import type { FC } from "react";

interface Props {
  /** 与即将挂载的编辑器主题保持一致，避免出现亮底闪黑 */
  variant?: "dark" | "light";
}

/**
 * Monaco 初始化期间的占位。
 * 默认的 `Loading...` 纯文本在编辑器区域里几乎看不见，这里给出明确的占位与文案。
 */
export const EditorLoading: FC<Props> = ({ variant = "dark" }) =>
  variant === "dark" ? (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#1e1e1e]">
      <Skeleton className="h-2 w-32 bg-white/15" />
      <Skeleton className="h-2 w-20 bg-white/10" />
      <span className="text-xs text-white/50">编辑器加载中…</span>
    </div>
  ) : (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-background">
      <Skeleton className="h-2 w-32" />
      <Skeleton className="h-2 w-20" />
      <span className="text-xs text-muted-foreground">编辑器加载中…</span>
    </div>
  );
