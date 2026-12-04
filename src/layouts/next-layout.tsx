import type { FC } from "react";
import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router";

import { AppSidebar } from "@/components/app-sidebar";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { menuData } from "@/layouts/next-menu-data";
import { findMenuItem } from "@/lib/utils";

const NextLayout: FC = () => {
  const { pathname } = useLocation();
  const current = findMenuItem(pathname, menuData);
  const scrollRef = useRef<HTMLDivElement>(null);

  // 切换路由时回到顶部，避免从长页面跳到短页面时停在中间
  // biome-ignore lint/correctness/useExhaustiveDependencies: pathname 只作为「路由变化」的触发条件
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="h-dvh overflow-hidden">
        <header className="flex h-16 shrink-0 items-center gap-3 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" />

          {current ? (
            <div className="flex min-w-0 flex-col gap-0.5">
              <h1 className="font-heading truncate text-sm font-medium">{current.name}</h1>
              {current.tips ? <p className="text-muted-foreground truncate text-xs">{current.tips}</p> : null}
            </div>
          ) : null}
        </header>
        <div ref={scrollRef} className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
};
export default NextLayout;
