import { matchPath } from "react-router";
import type { MenuGroup, MenuNode } from "@/typing";

export { cn } from "cn";

export const isMenuGroup = (node: MenuNode): node is MenuGroup => "children" in node;

export const isActive = (pathname: string, node: MenuNode): boolean => {
  if (isMenuGroup(node)) {
    return node.children.some((child) => isActive(pathname, child));
  }

  // end: true 表示只认精确匹配，同时天然兼容尾斜杠
  return matchPath({ path: node.path, end: true }, pathname) !== null;
};
