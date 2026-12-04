import { Icon } from "@/components/ui/Icon.tsx";
import type { MenuNode } from "@/typing";

export const menuData: MenuNode[] = [
  {
    name: "JSON",
    icon: <Icon name="FileBraces" />,
    children: [
      { name: "JSON 编辑器", tips: "多标签编辑，实时语法校验", path: "/json/json-editor" },
      { name: "JSON Formatter", tips: "格式化、压缩并校验 JSON", path: "/json/formatter" },
      { name: "JSON Diff", tips: "左右对比两段 JSON 的差异", path: "/json/json-diff" },
      { name: "JSON ⇄ Excel", tips: "JSON 与 Excel 表格双向转换", path: "/json/excel" },
    ],
  },
  {
    name: "Code",
    icon: <Icon name="Code" />,
    children: [
      { name: "格式转换", tips: "JSON / YAML / XML 互转", path: "/code/conversion" },
      { name: "Formatter", tips: "格式化 JSON / YAML / XML / Groovy", path: "/code/formatter" },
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
      { name: "Base-X", tips: "Base16 / 32 / 36 / 58 / 64 编解码", path: "/base64" },
      { name: "Hashing", tips: "计算 MD5 / SHA1 / SHA256 / SHA512", path: "/hash" },
    ],
  },
  {
    name: "URL",
    tips: "URL 编码与解码，处理中文和特殊字符",
    path: "/url",
    icon: <Icon name="Link" />,
  },
  {
    name: "文本编辑器",
    icon: <Icon name="FilePen" />,
    children: [
      { name: "富文本编辑器", tips: "Quill 编辑器，带完整工具栏", path: "/writer", icon: <Icon name="FilePen" /> },
      { name: "Tiptap", tips: "代码块高亮、上下标与文本标记", path: "/tiptap" },
      { name: "editorcn", tips: "对齐、字体颜色、高亮与字数统计", path: "/editorcn" },
    ],
  },
  {
    name: "Markdown",
    tips: "两种 Markdown 编辑器，可对比渲染与交互差异",
    icon: <Icon name="Pen" />,
    children: [
      { name: "mdx-editor", tips: "所见即所得，支持表格与代码块", path: "/markdown/mdx-editor" },
      { name: "Milkdown", tips: "所见即所得 Markdown，输入即时渲染", path: "/markdown/milkdown" },
    ],
  },
  {
    name: "时间戳（Timestamp）",
    tips: "Unix 时间戳与日期时间互转，自动识别秒和毫秒",
    path: "/timestamp",
    icon: <Icon name="Timer" />,
  },
  {
    name: "换算（Transform）",
    tips: "网络速率单位换算，bps 与 B/s 双向转换",
    path: "/transform",
    icon: <Icon name="Repeat" />,
  },
  {
    name: "安全",
    tips: "随机 ID，随机用户名，随机密码",
    icon: <Icon name="ShieldCheck" />,
    children: [
      { name: "ID", tips: "生成 Cuid2、ObjectId、NanoID、UUID、雪花 ID", path: "/generator/id" },
      { name: "密码", tips: "生成密码", path: "/password" },
      { name: "TOTP 验证码", tips: "本地生成 6 位动态验证码，兼容常见身份验证器", path: "/totp" },
    ],
  },
];
