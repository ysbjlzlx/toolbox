import { matchPath } from "react-router";

import type { MenuGroup, MenuItem, MenuNode } from "@/typing";

export const isMenuGroup = (node: MenuNode): node is MenuGroup => "children" in node;

export type FlatMenuItem = MenuItem & { group: string };

/** 把两级菜单拍平，便于命令面板与首页统一搜索 */
export const flattenMenu = (nodes: MenuNode[], topGroup = "工具"): FlatMenuItem[] => {
  const entries: FlatMenuItem[] = [];

  for (const node of nodes) {
    if (isMenuGroup(node)) {
      for (const child of node.children) {
        entries.push({ ...child, group: node.name });
      }
    } else {
      entries.push({ ...node, group: topGroup });
    }
  }

  return entries;
};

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

/** 找出当前路由的面包屑链路：顶层项直接返回 [item]，分组下的子项返回 [group, item] */
export const findMenuPath = (pathname: string, menuData: MenuNode[]): MenuNode[] => {
  for (const node of menuData) {
    if (isMenuGroup(node)) {
      const child = node.children.find((item) => isActive(pathname, item));
      if (child) {
        return [node, child];
      }
      continue;
    }

    if (isActive(pathname, node)) {
      return [node];
    }
  }

  return [];
};
