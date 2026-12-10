import { Skeleton } from "@workspace/ui/components/skeleton";
import { Suspense, lazy, type FC } from "react";

type PageModule = { Component?: FC; default?: FC };

/**
 * 内容区骨架：沿用 PageContainer 的内边距与栅格节奏，避免骨架和真实内容之间二次跳动。
 * 用 CSS 延迟 150ms 淡入，快速加载时不会闪一下。
 */
const PageSkeleton: FC = () => (
  <div className="flex min-h-full w-full flex-col p-4 md:p-5">
    <div className="flex animate-in flex-col gap-3 delay-150 fade-in-0 fill-mode-both md:gap-4">
      <Skeleton className="h-8 w-40 shrink-0" />
      <Skeleton className="h-[min(60vh,32rem)] w-full" />
    </div>
  </div>
);

/**
 * 页面级懒加载：layout（sidebar / header）先渲染，只有内容区进入 Suspense。
 * 相比路由级 `lazy`，导航不会被整棵树阻塞，慢速下也能立刻看到框架。
 */
export const lazyPage = (loader: () => Promise<PageModule>): FC => {
  const LazyPage = lazy(() => loader().then((mod) => ({ default: (mod.Component ?? mod.default) as FC })));

  return () => (
    <Suspense fallback={<PageSkeleton />}>
      <LazyPage />
    </Suspense>
  );
};
