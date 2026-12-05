import { matchPath } from "react-router";

import type { MenuGroup, MenuItem, MenuNode } from "@/typing";

export { cn } from "cn";

export const isMenuGroup = (node: MenuNode): node is MenuGroup => "children" in node;

export const isActive = (pathname: string, node: MenuNode): boolean => {
  if (isMenuGroup(node)) {
    return node.children.some((child) => isActive(pathname, child));
  }

  // end: true 表示只认精确匹配，同时天然兼容尾斜杠
  return matchPath({ path: node.path, end: true }, pathname) !== null;
};

/** 找出当前路由对应的菜单项，用于顶部标题；未命中返回 null */
export const findMenuItem = (pathname: string, menuData: MenuNode[]): MenuItem | null => {
  for (const node of menuData) {
    if (isMenuGroup(node)) {
      const child = node.children.find((item) => isActive(pathname, item));
      if (child) {
        return child;
      }
      continue;
    }

    if (isActive(pathname, node)) {
      return node;
    }
  }

  return null;
};
