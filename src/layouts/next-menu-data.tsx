import { Icon } from "@/components/Icon";
import type { MenuNode } from "@/typing";

export const menuData: MenuNode[] = [
  {
    name: "JSON 编辑器",
    tips: "多标签编辑，实时语法校验",
    keywords: ["json", "编辑器", "格式化", "校验"],
    path: "/json",
    icon: <Icon name="FileBraces" />,
  },
  {
    name: "Diff",
    tips: "左右对比两段代码，可自动识别语言",
    keywords: ["diff", "对比", "比较", "代码对比"],
    path: "/diff",
    icon: <Icon name="FileDiff" />,
  },
  {
    name: "JSON ⇄ Excel",
    tips: "JSON 与 Excel 表格双向转换",
    keywords: ["json", "excel", "表格", "xlsx", "转换"],
    path: "/json/excel",
    icon: <Icon name="ArrowLeftRight" />,
  },
  {
    name: "Code",
    icon: <Icon name="Code" />,
    children: [
      {
        name: "格式转换",
        tips: "JSON / YAML / XML 互转",
        keywords: ["json", "yaml", "xml", "conversion", "转换"],
        path: "/code/conversion",
      },
      {
        name: "Formatter",
        tips: "格式化 JSON / YAML / XML / CSS / HTML / Markdown，可自动识别",
        keywords: ["formatter", "格式化", "json", "yaml", "xml", "css", "html", "markdown"],
        path: "/code/formatter",
      },
    ],
  },
  {
    name: "图片",
    icon: <Icon name="Image" />,
    children: [
      {
        name: "占位图",
        tips: "快速便捷生成占位图",
        keywords: ["placeholder", "图片", "picsum"],
        path: "/image/placeholder",
      },
      {
        name: "QRCode",
        tips: "为字符串生成对应的 QRCode 图片",
        keywords: ["二维码", "qrcode", "wifi", "图片"],
        path: "/image/qrcode",
      },
    ],
  },
  {
    name: "字符串",
    icon: <Icon name="WholeWord" />,
    children: [
      {
        name: "Base-X",
        tips: "Base16 / 32 / 36 / 58 / 64 编解码",
        keywords: ["base", "base64", "编解码"],
        path: "/base64",
      },
      {
        name: "Hashing",
        tips: "计算 MD5 / SHA1 / SHA256 / SHA512",
        keywords: ["hash", "md5", "sha", "摘要"],
        path: "/hash",
      },
    ],
  },
  {
    name: "URL",
    tips: "URL 编码与解码，处理中文和特殊字符",
    keywords: ["url", "编码", "解码", "encode", "decode"],
    path: "/url",
    icon: <Icon name="Link" />,
  },
  {
    name: "文本编辑器",
    tips: "富文本与 Markdown 编辑器，可对比渲染与交互差异",
    icon: <Icon name="FilePen" />,
    children: [
      {
        name: "Tiptap",
        tips: "代码块高亮、上下标与文本标记",
        keywords: ["editor", "编辑器", "富文本"],
        path: "/tiptap",
      },
      {
        name: "editorcn",
        tips: "对齐、字体颜色、高亮与字数统计",
        keywords: ["editor", "编辑器", "富文本"],
        path: "/editorcn",
      },
      {
        name: "mdx-editor",
        tips: "所见即所得，支持表格与代码块",
        keywords: ["markdown", "mdx", "编辑器"],
        path: "/markdown/mdx-editor",
      },
      {
        name: "Milkdown",
        tips: "所见即所得 Markdown，输入即时渲染",
        keywords: ["markdown", "milkdown", "编辑器"],
        path: "/markdown/milkdown",
      },
    ],
  },
  {
    name: "时间戳（Timestamp）",
    tips: "Unix 时间戳与日期时间互转，自动识别秒和毫秒",
    keywords: ["timestamp", "时间", "日期", "date"],
    path: "/timestamp",
    icon: <Icon name="Timer" />,
  },
  {
    name: "换算（Transform）",
    tips: "网络速率与气压单位换算，支持 bps、B/s、bar、psi、kPa、MPa",
    keywords: ["transform", "单位", "气压", "网速", "带宽", "convert"],
    path: "/transform",
    icon: <Icon name="Repeat" />,
  },
  {
    name: "比价（Price Compare）",
    tips: "同品不同规格按单位价排名，支持重量、体积、件数三类",
    keywords: ["price", "比价", "单价", "规格"],
    path: "/price-compare",
    icon: <Icon name="ArrowLeftRight" />,
  },
  {
    name: "AA 分摊（Split Bill）",
    tips: "一行人的花费按人头均摊，算出谁该收谁该付",
    keywords: ["split", "aa", "分摊", "账单", "记账"],
    path: "/aa-split",
    icon: <Icon name="Shuffle" />,
  },
  {
    name: "安全",
    tips: "随机 ID，随机用户名，随机密码",
    icon: <Icon name="ShieldCheck" />,
    children: [
      {
        name: "ID",
        tips: "生成 Cuid2、ObjectId、NanoID、UUID、雪花 ID",
        keywords: ["id", "uuid", "nanoid", "cuid", "雪花"],
        path: "/generator/id",
      },
      { name: "密码", tips: "生成密码", keywords: ["password", "口令", "短语密码", "pin"], path: "/password" },
      {
        name: "TOTP 验证码",
        tips: "本地生成 6 位动态验证码，兼容常见身份验证器",
        keywords: ["totp", "验证码", "2fa", "动态口令"],
        path: "/totp",
      },
    ],
  },
];
