import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@workspace/ui/components/sidebar";
import { useMemo } from "react";
import { Link, useLocation } from "react-router";

import { Icon } from "@/components/Icon";
import { useRecentTools } from "@/hooks/use-recent-tools";
import { flattenMenu, isActive, isMenuGroup } from "@/lib/utils";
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

function NavLeaf({ item, pathname, collapsed }: { item: MenuItem; pathname: string; collapsed: boolean }) {
  const active = isActive(pathname, item);
  // 移动端侧边栏是抽屉，点链接后要主动关掉；桌面端这个调用是空操作
  const { setOpenMobile, isMobile } = useSidebar();

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        isActive={active}
        aria-current={active ? "page" : undefined}
        tooltip={collapsed ? tipsProps(item.name, item.tips) : undefined}
        render={
          <Link
            to={item.path}
            onClick={() => {
              if (isMobile) {
                setOpenMobile(false);
              }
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

/** 收起成图标导轨时，分类只显示一个图标，点击后展开侧边栏查看子项 */
function CollapsedCategory({ group, pathname }: { group: MenuGroup; pathname: string }) {
  const { setOpen } = useSidebar();
  const active = isActive(pathname, group);

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        isActive={active}
        tooltip={tipsProps(group.name, group.tips)}
        onClick={() => {
          setOpen(true);
        }}
      >
        {group.icon}
        <span>{group.name}</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

export function NavMain({ menuData }: { menuData: MenuNode[] }) {
  const { pathname } = useLocation();
  const { state, isMobile } = useSidebar();
  const collapsed = !isMobile && state === "collapsed";
  const recentPaths = useRecentTools();

  const entries = useMemo(() => flattenMenu(menuData), [menuData]);
  const recentItems = useMemo(
    () =>
      recentPaths
        .map((path) => entries.find((entry) => entry.path === path))
        .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry)),
    [entries, recentPaths],
  );

  const home: MenuItem = { name: "首页", path: "/", icon: <Icon name="Home" /> };

  if (collapsed) {
    return (
      <SidebarGroup>
        <SidebarGroupLabel>导航</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <NavLeaf item={home} pathname={pathname} collapsed={collapsed} />
            {recentItems.map((item) => (
              <NavLeaf key={item.path} item={item} pathname={pathname} collapsed={collapsed} />
            ))}
            {menuData.map((node) =>
              isMenuGroup(node) ? (
                <CollapsedCategory key={node.name} group={node} pathname={pathname} />
              ) : (
                <NavLeaf key={node.path} item={node} pathname={pathname} collapsed={collapsed} />
              ),
            )}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    );
  }

  return (
    <>
      <SidebarGroup>
        <SidebarGroupLabel>导航</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <NavLeaf item={home} pathname={pathname} collapsed={false} />
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      {recentItems.length > 0 ? (
        <SidebarGroup>
          <SidebarGroupLabel>最近使用</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {recentItems.map((item) => (
                <NavLeaf key={item.path} item={item} pathname={pathname} collapsed={false} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      ) : null}

      {menuData.map((node) =>
        isMenuGroup(node) ? (
          <SidebarGroup key={node.name}>
            <SidebarGroupLabel>{node.name}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {node.children.map((child) => (
                  <NavLeaf key={child.path} item={child} pathname={pathname} collapsed={false} />
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ) : (
          <SidebarGroup key={node.path}>
            <SidebarGroupContent>
              <SidebarMenu>
                <NavLeaf item={node} pathname={pathname} collapsed={false} />
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ),
      )}
    </>
  );
}
