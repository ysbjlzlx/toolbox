import { Icon } from "@/components/ui/Icon.tsx";
import type { MenuNode } from "@/typing";

export const menuData: MenuNode[] = [
  {
    name: "JSON",
    icon: <Icon name="FileBraces" />,
    children: [
      { name: "JSON 编辑器", path: "/json/json-editor" },
      { name: "JSON Formatter", path: "/json/formatter" },
      { name: "JSON Diff", path: "/json/json-diff" },
      { name: "JSON ⇄ Excel", path: "/json/excel" },
    ],
  },
  {
    name: "Code",
    icon: <Icon name="Code" />,
    children: [
      { name: "格式转换", path: "/code/conversion" },
      { name: "Formatter", path: "/code/formatter" },
    ],
  },
  {
    name: "图片",
    icon: <Icon name="Image" />,
    children: [
      { name: "占位图", tips: "快速便捷生成占位图", path: "/image/placeholder" },
      { name: "QRCode", tips: "为字符串生成对应的 QRCode 图片", path: "/image/qrcode" },
    ],
  },
  {
    name: "字符串",
    icon: <Icon name="WholeWord" />,
    children: [
      { name: "Base-X", path: "/base64" },
      { name: "Hashing", path: "/hash" },
    ],
  },
  {
    name: "URL",
    tips: "URL(Uniform Resource Locator) 统一资源定位符，俗称网页地址，简称网址，是因特网上标准的资源的地址（Address），如同在网络上的门牌。",
    path: "/url",
    icon: <Icon name="Link" />,
  },
  {
    name: "文本编辑器",
    icon: <Icon name="FilePen" />,
    children: [
      { name: "富文本编辑器", tips: "Quill", path: "/writer", icon: <Icon name="FilePen" /> },
      { name: "Tiptap", tips: "Tiptap", path: "/tiptap" },
      { name: "editorcn", tips: "editorcn", path: "/editorcn" },
    ],
  },
  {
    name: "Markdown",
    tips: "Markdown 是一种轻量级标记语言，它允许人们使用易读易写的纯文本格式编写文档。",
    icon: <Icon name="Pen" />,
    children: [
      { name: "mdx-editor", path: "/markdown/mdx-editor" },
      { name: "Milkdown", path: "/markdown/milkdown" },
      { name: "Vditor", path: "/markdown/vditor" },
    ],
  },
  {
    name: "时间戳（Timestamp）",
    tips: "时间戳（Timestamp）",
    path: "/timestamp",
    icon: <Icon name="Timer" />,
  },
  {
    name: "换算（Transform）",
    tips: "宽带速率",
    path: "/transform",
    icon: <Icon name="Repeat" />,
  },
  {
    name: "安全",
    tips: "随机 ID，随机用户名，随机密码",
    icon: <Icon name="ShieldCheck" />,
    children: [
      { name: "ID", path: "/generator/id" },
      { name: "密码", tips: "生成密码", path: "/password" },
    ],
  },
];
