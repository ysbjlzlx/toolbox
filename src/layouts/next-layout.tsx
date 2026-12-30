import { SidebarInset, SidebarProvider, SidebarTrigger } from "@workspace/ui/components/sidebar";
import type { FC } from "react";
import { useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router";

import { AppSidebar } from "@/components/app-sidebar";
import { CommandMenu, CommandMenuTrigger } from "@/components/CommandMenu";
import { menuData } from "@/layouts/next-menu-data";
import { findMenuPath, isMenuGroup } from "@/lib/utils";

const NextLayout: FC = () => {
  const { pathname } = useLocation();
  const path = findMenuPath(pathname, menuData);
  const lastNode = path.at(-1);
  const current = lastNode && !isMenuGroup(lastNode) ? lastNode : null;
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
    <SidebarProvider defaultOpen className="h-dvh min-h-0">
      <AppSidebar collapsible="icon" />
      <SidebarInset className="flex h-dvh min-w-0 flex-col overflow-hidden bg-background">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border/60 px-3 md:px-4">
          <div className="flex w-8 shrink-0 items-center">
            <SidebarTrigger className="-ml-1" />
          </div>
          <div className="flex-1 md:hidden" />
          <div className="hidden min-w-0 flex-1 justify-center md:flex">
            <CommandMenuTrigger
              variant="bar"
              onClick={() => {
                setCommandOpen(true);
              }}
            />
          </div>
          <div className="flex w-8 shrink-0 justify-end md:hidden">
            <CommandMenuTrigger
              variant="icon"
              onClick={() => {
                setCommandOpen(true);
              }}
            />
          </div>
          <div className="hidden w-8 shrink-0 md:block" />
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
