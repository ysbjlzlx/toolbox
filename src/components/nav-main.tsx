import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@workspace/ui/components/collapsible";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@workspace/ui/components/sidebar";
import { Tooltip, TooltipContent, TooltipTrigger } from "@workspace/ui/components/tooltip";
import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router";

import { isActive, isMenuGroup } from "@/lib/utils";
import type { MenuGroup, MenuItem, MenuNode } from "@/typing";

/** 悬停提示内容：标题 + 可选说明 */
function TipsBody({ name, tips }: { name: string; tips?: string }) {
  return (
    <span className="flex flex-col gap-0.5 text-left">
      <span className="font-medium">{name}</span>
      {tips ? <span className="opacity-75">{tips}</span> : null}
    </span>
  );
}

/** SidebarMenuButton 自带的 tooltip 只在侧边栏收起时显示，这里强制展开 */
const tipsProps = (name: string, tips?: string) => ({
  hidden: false,
  side: "right" as const,
  sideOffset: 8,
  className: "max-w-56",
  children: <TipsBody name={name} tips={tips} />,
});

function NavLeaf({ item, pathname }: { item: MenuItem; pathname: string }) {
  const active = isActive(pathname, item);
  // 移动端侧边栏是抽屉，点链接后要主动关掉；桌面端这个调用是空操作
  const { setOpenMobile } = useSidebar();

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        isActive={active}
        aria-current={active ? "page" : undefined}
        tooltip={tipsProps(item.name, item.tips)}
        render={
          <Link
            to={item.path}
            onClick={() => {
              setOpenMobile(false);
            }}
          />
        }
      >
        {item.icon}
        <span>{item.name}</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

function NavGroupItem({ group, pathname }: { group: MenuGroup; pathname: string }) {
  const active = isActive(pathname, group);
  const { setOpenMobile } = useSidebar();
  const [open, setOpen] = useState(active);
  const [prevActive, setPrevActive] = useState(active);

  // 路由切到本组时自动展开：在与 props 变化同一轮渲染里调整 state，避免额外渲染
  if (active !== prevActive) {
    setPrevActive(active);
    if (active) {
      setOpen(true);
    }
  }

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <SidebarMenuItem>
        <CollapsibleTrigger
          render={
            <SidebarMenuButton isActive={active} className="w-full" tooltip={tipsProps(group.name, group.tips)}>
              {group.icon}
              <span>{group.name}</span>
              <ChevronRight className="ml-auto" />
            </SidebarMenuButton>
          }
        />

        <CollapsibleContent>
          <SidebarMenuSub>
            {group.children.map((child) => {
              const childActive = isActive(pathname, child);

              return (
                <SidebarMenuSubItem key={child.path}>
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <SidebarMenuSubButton
                          isActive={childActive}
                          aria-current={childActive ? "page" : undefined}
                          render={
                            <Link
                              to={child.path}
                              onClick={() => {
                                setOpenMobile(false);
                              }}
                            />
                          }
                        >
                          <span>{child.name}</span>
                        </SidebarMenuSubButton>
                      }
                    />
                    <TooltipContent side="right" sideOffset={8} className="max-w-56">
                      <TipsBody name={child.name} tips={child.tips} />
                    </TooltipContent>
                  </Tooltip>
                </SidebarMenuSubItem>
              );
            })}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
}

export function NavMain({ menuData }: { menuData: MenuNode[] }) {
  const { pathname } = useLocation();

  return (
    <SidebarGroup>
      <SidebarGroupLabel>工具</SidebarGroupLabel>
      <SidebarMenu>
        {menuData.map((node) =>
          isMenuGroup(node) ? (
            <NavGroupItem key={node.name} group={node} pathname={pathname} />
          ) : (
            <NavLeaf key={node.path} item={node} pathname={pathname} />
          ),
        )}
      </SidebarMenu>
    </SidebarGroup>
  );
}
