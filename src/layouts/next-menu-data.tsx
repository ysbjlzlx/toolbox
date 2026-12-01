import { Icon } from "@/components/ui/Icon.tsx";
import type { MenuObject } from "@/typing";

export const menuData: MenuObject[] = [
  {
    name: "JSON",
    icon: <Icon name="FileBraces" />,
    isActive: true,
    children: [
      {
        name: "JSON 编辑器",
        path: "/json/json-editor",
        key: "/json/json-editor",
        isActive: true,
      },
      {
        name: "JSON Formatter",
        path: "/json/formatter",
        key: "/json/formatter",
      },
      {
        name: "JSON Diff",
        path: "/json/json-diff",
        key: "/json/json-diff",
      },
      {
        name: "JSON To Excel",
        path: "/json/json-to-excel",
        key: "/json/json-to-excel",
        disabled: true,
      },
    ],
  },
  {
    name: "Code",
    icon: <Icon name="Code" />,
    children: [
      {
        name: "格式转换",
        path: "/code/conversion",
        key: "/code/conversion",
      },
      {
        name: "Formatter",
        path: "/code/formatter",
        key: "/code/formatter",
      },
    ],
  },
  {
    name: "图片",
    icon: <Icon name="Image" />,
    children: [
      {
        name: "占位图",
        desc: "快速便捷生成占位图",
        path: "/image/placeholder",
      },
      {
        name: "QRCode",
        desc: "为字符串生成对应的 QRCode 图片",
        path: "/image/qrcode",
      },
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
    desc: "URL(Uniform Resource Locator) 统一资源定位符，俗称网页地址，简称网址，是因特网上标准的资源的地址（Address），如同在网络上的门牌。",
    path: "/url",
    icon: <Icon name="Link" />,
  },
  {
    name: "文本编辑器",
    icon: <Icon name="FilePen" />,
    children: [
      {
        name: "富文本编辑器",
        desc: "Quill",
        path: "/writer",
        icon: <Icon name="FilePen" />,
      },
      {
        name: "Tiptap",
        desc: "Tiptap",
        path: "/tiptap",
      },
      {
        name: "editorcn",
        desc: "editorcn",
        path: "/editorcn",
      },
    ],
  },
  {
    name: "Markdown",
    desc: "Markdown 是一种轻量级标记语言，它允许人们使用易读易写的纯文本格式编写文档。",
    icon: <Icon name="Pen" />,
    children: [
      { name: "mdx-editor", path: "/markdown/mdx-editor" },
      { name: "Milkdown", path: "/markdown/milkdown" },
      { name: "Vditor", path: "/markdown/vditor" },
      { name: "XNote", path: "/markdown/xnote" },
    ],
  },
  {
    name: "Excel",
    desc: "Excel 转 JSON",
    path: "/excel",
    icon: <Icon name="Sheet" />,
  },
  {
    name: "时间戳（Timestamp）",
    desc: "时间戳（Timestamp）",
    path: "/timestamp",
    icon: <Icon name="Timer" />,
  },
  {
    name: "换算（Transform）",
    desc: "宽带速率",
    path: "/transform",
    icon: <Icon name="Repeat" />,
  },
  {
    name: "安全",
    desc: "随机 ID，随机用户名，随机密码",
    icon: <Icon name="ShieldCheck" />,
    children: [
      { name: "ID", path: "/generator/id" },
      {
        name: "密码",
        desc: "生成密码",
        path: "/password",
      },
    ],
  },
];
