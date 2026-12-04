import { cn } from "cn";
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
}

/**
 * 页面统一外层：一致的左右内边距、内容最大宽度与栅格间距。
 * 滚动由 layout 的 main 容器统一承担，页面只需关心自己的高度分配。
 */
const PageContainer: FC<PageContainerProps> = ({ size = "default", className, children, ...props }) => (
  <div
    className={cn("mx-auto flex min-h-0 w-full flex-1 flex-col gap-4 p-4 md:p-6", widthMap[size], className)}
    {...props}
  >
    {children}
  </div>
);

export default PageContainer;
