/** 叶子节点：一定能点进某个路由 */
export type MenuItem = {
  name: string;
  path: string;
  icon?: ReactNode;
  /** 鼠标悬停时展示的补充说明 */
  tips?: string;
  /** 命令面板搜索用的别名与关键词，不用于展示 */
  keywords?: string[];
};

/** 分组节点：自身不对应路由，只负责收纳子项 */
export type MenuGroup = {
  name: string;
  icon?: ReactNode;
  tips?: string;
  children: MenuItem[];
};

export type MenuNode = MenuItem | MenuGroup;
