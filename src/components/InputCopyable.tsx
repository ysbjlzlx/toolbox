import { cn } from "@workspace/ui/lib/utils";

import CopyTextButton from "@/components/CopyTextButton";

export interface Props {
  value?: string;
  tag?: string | null;
  className?: string;
  /** 值为空时的占位文案，默认一条短横线 */
  emptyText?: string;
  /** 空值展示的是错误说明时，用警示色显示 */
  error?: boolean;
}

/** 只读结果行：左侧标签、中间等宽值、右侧复制按钮；窄屏时标签换到值上方 */
const InputCopyable = ({ value, tag, className, emptyText = "—", error = false }: Props) => {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 rounded-lg px-3 py-2 transition-colors hover:bg-muted/50 sm:flex-row sm:items-start sm:gap-3",
        className,
      )}
    >
      {tag ? <span className="shrink-0 text-xs leading-5 font-medium text-muted-foreground sm:w-20">{tag}</span> : null}
      <div className="flex min-w-0 flex-1 items-start gap-2">
        <span className="min-w-0 flex-1 font-mono text-[13px] leading-5 break-all select-all">
          {value || <span className={cn(error ? "text-destructive" : "text-muted-foreground")}>{emptyText}</span>}
        </span>
        {value ? (
          <CopyTextButton text={value} variant="ghost" size="icon-sm" className="shrink-0 text-muted-foreground" />
        ) : null}
      </div>
    </div>
  );
};

export default InputCopyable;
