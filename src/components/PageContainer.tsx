import { cn } from "@workspace/ui/lib/utils";
import type { ComponentProps, FC } from "react";

const widthMap = {
  narrow: "max-w-3xl",
  default: "max-w-5xl",
  wide: "max-w-7xl",
  full: "max-w-none",
} as const;

export type PageContainerSize = keyof typeof widthMap;

interface PageContainerProps extends ComponentProps<"div"> {
  /** 内容最大宽度，默认 default（max-w-5xl） */
  size?: PageContainerSize;
  /**
   * 撑满可用高度，内容超高时不滚动（编辑器类页面）。
   * 默认 false：页面高度随内容，超出部分由 layout 的滚动容器承担。
   */
  fill?: boolean;
}

/**
 * 页面统一外层：一致的左右内边距、内容最大宽度与栅格间距。
 * 默认高度随内容，短页面由 min-h-full 撑满可视区；
 * 需要固定高度的编辑器页面传 fill，页面高度锁定为视口高度，内部自行分配剩余空间。
 */
const PageContainer: FC<PageContainerProps> = ({ size = "default", fill = false, className, children, ...props }) => (
  <div
    className={cn(
      "mx-auto flex w-full flex-col gap-3 p-4 md:gap-4 md:p-5",
      fill ? "h-full min-h-0 overflow-hidden" : "min-h-full",
      widthMap[size],
      className,
    )}
    {...props}
  >
    {children}
  </div>
);

export default PageContainer;
