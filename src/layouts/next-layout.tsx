import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@workspace/ui/components/breadcrumb";
import { Separator } from "@workspace/ui/components/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@workspace/ui/components/sidebar";
import type { FC } from "react";
import { useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router";

import { AppSidebar } from "@/components/app-sidebar";
import { CommandMenu, CommandMenuTrigger } from "@/components/CommandMenu";
import { menuData } from "@/layouts/next-menu-data";
import { findMenuPath } from "@/lib/utils";

const NextLayout: FC = () => {
  const { pathname } = useLocation();
  const path = findMenuPath(pathname, menuData);
  const current = path.at(-1);
  const currentName = current?.name;
  const scrollRef = useRef<HTMLDivElement>(null);
  const [commandOpen, setCommandOpen] = useState(false);

  // 切换路由时回到顶部，避免从长页面跳到短页面时停在中间
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
    // oxlint-disable-next-line react/exhaustive-effect-dependencies -- pathname 只作为「路由变化」的触发条件
  }, [pathname]);

  // 浏览器标签、历史记录与 PWA 标题跟当前工具走
  useEffect(() => {
    document.title = currentName ? `${currentName} · Toolbox` : "Toolbox";
  }, [currentName]);

  // ⌘K / Ctrl+K 打开命令面板
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((open) => !open);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <SidebarProvider className="h-dvh min-h-0">
      <AppSidebar variant="inset" />
      <SidebarInset className="h-dvh overflow-hidden md:h-[calc(100dvh-1rem)]">
        <header className="flex h-16 shrink-0 items-center gap-2">
          <div className="flex min-w-0 items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 data-vertical:h-4 data-vertical:self-auto" />
            <Breadcrumb className="min-w-0">
              <BreadcrumbList className="text-sm/relaxed">
                {path.slice(0, -1).map((node) => (
                  <BreadcrumbItem key={node.name} className="hidden md:inline-flex">
                    <span className="truncate">{node.name}</span>
                    <BreadcrumbSeparator className="hidden md:block" />
                  </BreadcrumbItem>
                ))}
                {current ? (
                  <BreadcrumbItem className="min-w-0">
                    <BreadcrumbPage className="truncate">{current.name}</BreadcrumbPage>
                  </BreadcrumbItem>
                ) : null}
              </BreadcrumbList>
            </Breadcrumb>
            {current?.tips ? (
              <p className="ml-1 hidden truncate text-sm/relaxed text-muted-foreground md:block">{current.tips}</p>
            ) : null}
          </div>
          <div className="ml-auto pr-4">
            <CommandMenuTrigger
              onClick={() => {
                setCommandOpen(true);
              }}
            />
          </div>
        </header>
        <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto">
          <Outlet />
        </div>
      </SidebarInset>
      <CommandMenu open={commandOpen} onOpenChange={setCommandOpen} />
    </SidebarProvider>
  );
};
export default NextLayout;
