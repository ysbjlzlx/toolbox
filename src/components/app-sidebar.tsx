import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@workspace/ui/components/sidebar";
import { GitBranch, MessageCircle, Tag } from "lucide-react";
import type * as React from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router";

import { menuData } from "@/layouts/next-menu-data";

import { NavMain } from "./nav-main";

/** 底部次级入口：项目仓库与反馈 */
const secondaryItems = [
  { name: "GitHub", href: "https://github.com/ysbjlzlx/toolbox", icon: <GitBranch /> },
  { name: "反馈", href: "https://github.com/ysbjlzlx/toolbox/issues", icon: <MessageCircle /> },
];

type BuildInfo = { branch: string; tag: string; commit: string };

const initialBuildInfo: BuildInfo = {
  branch: __BUILD_BRANCH__,
  tag: __BUILD_TAG__,
  commit: __BUILD_COMMIT__,
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { setOpenMobile } = useSidebar();
  const [buildInfo, setBuildInfo] = useState<BuildInfo>(initialBuildInfo);

  // 开发模式下打包信息是在启动时注入的，这里主动取一次最新的分支 / tag / commit
  useEffect(() => {
    if (!import.meta.env.DEV) {
      return;
    }

    let cancelled = false;
    fetch("/__build-info")
      .then((response) => (response.ok ? response.json() : null))
      .then((info: BuildInfo | null) => {
        if (!cancelled && info) {
          setBuildInfo(info);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const versionTitle = `构建自 ${buildInfo.branch}${buildInfo.commit ? ` @ ${buildInfo.commit}` : ""}${
    buildInfo.tag ? `（${buildInfo.tag}）` : ""
  }`;

  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              render={
                <Link
                  to="/json"
                  onClick={() => {
                    setOpenMobile(false);
                  }}
                />
              }
            >
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                <img src="/logo.png" alt="logo" className="bg-white" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">Toolbox</span>
                <span className="truncate text-xs">本地工具集</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain menuData={menuData} />
      </SidebarContent>
      <SidebarFooter>
        <div
          className="flex items-center gap-1.5 px-2 text-xs text-sidebar-foreground/60 group-data-[collapsible=icon]:hidden"
          title={versionTitle}
        >
          <Tag className="mt-0.5 size-3 shrink-0" />
          <div className="min-w-0 flex-1 leading-tight">
            <div className="truncate font-mono">
              {buildInfo.branch}
              {buildInfo.tag ? ` · ${buildInfo.tag}` : ""}
            </div>
            <div className="truncate font-mono text-sidebar-foreground/60">{buildInfo.commit || "unknown"}</div>
          </div>
        </div>
        <SidebarMenu>
          {secondaryItems.map((item) => (
            <SidebarMenuItem key={item.name}>
              <SidebarMenuButton
                size="sm"
                render={<a href={item.href} aria-label={item.name} target="_blank" rel="noreferrer" />}
              >
                {item.icon}
                <span>{item.name}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
