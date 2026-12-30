import { Icon } from "@/components/Icon";
import type { MenuNode } from "@/typing";

export const menuData: MenuNode[] = [
  {
    name: "编码与文本",
    icon: <Icon name="Code" />,
    children: [
      {
        name: "JSON 编辑器",
        tips: "多标签编辑，实时语法校验",
        keywords: ["json", "编辑器", "格式化", "校验"],
        path: "/json",
        icon: <Icon name="FileBraces" />,
      },
      {
        name: "JSON 格式转换",
        tips: "JSON / YAML / XML / Excel 互转",
        keywords: ["json", "yaml", "xml", "excel", "xlsx", "表格", "conversion", "转换"],
        path: "/code/conversion",
        icon: <Icon name="Repeat" />,
      },
      {
        name: "代码格式化",
        tips: "格式化 JSON / YAML / XML / CSS / HTML / Markdown，可自动识别",
        keywords: ["formatter", "格式化", "json", "yaml", "xml", "css", "html", "markdown"],
        path: "/code/formatter",
        icon: <Icon name="CodeXml" />,
      },
      {
        name: "代码对比",
        tips: "左右对比两段代码，可自动识别语言",
        keywords: ["diff", "对比", "比较", "代码对比"],
        path: "/diff",
        icon: <Icon name="FileDiff" />,
      },
      {
        name: "URL 编解码",
        tips: "URL 编码与解码，处理中文和特殊字符",
        keywords: ["url", "编码", "解码", "encode", "decode"],
        path: "/url",
        icon: <Icon name="Link" />,
      },
      {
        name: "Base-X 与 Hash",
        tips: "Base-X 编解码与 MD5 / SHA1 / SHA256 / SHA512 摘要",
        keywords: ["base", "base64", "编解码", "hash", "md5", "sha", "摘要"],
        path: "/codec",
        icon: <Icon name="Hash" />,
      },
      {
        name: "编辑器",
        tips: "Tiptap、editorcn、MDX Editor、Milkdown",
        keywords: ["editor", "编辑器", "富文本", "markdown", "mdx", "milkdown", "tiptap", "editorcn"],
        path: "/editor",
        icon: <Icon name="FilePen" />,
      },
    ],
  },
  {
    name: "图像与安全",
    icon: <Icon name="ShieldCheck" />,
    children: [
      {
        name: "二维码",
        tips: "为文本、网址或 Wi-Fi 生成二维码",
        keywords: ["二维码", "qrcode", "wifi", "图片"],
        path: "/image/qrcode",
        icon: <Icon name="QrCode" />,
      },
      {
        name: "占位图",
        tips: "快速便捷生成占位图",
        keywords: ["placeholder", "图片", "picsum"],
        path: "/image/placeholder",
        icon: <Icon name="Image" />,
      },
      {
        name: "ID 与密码",
        tips: "生成 Cuid2 / NanoID / UUID 与随机密码、短语密码",
        keywords: ["id", "uuid", "nanoid", "cuid", "password", "口令", "短语密码", "密码"],
        path: "/generator",
        icon: <Icon name="KeyRound" />,
      },
      {
        name: "TOTP 验证码",
        tips: "本地生成 6 位动态验证码，兼容常见身份验证器",
        keywords: ["totp", "验证码", "2fa", "动态口令"],
        path: "/totp",
        icon: <Icon name="ShieldCheck" />,
      },
    ],
  },
  {
    name: "生活计算",
    icon: <Icon name="Calculator" />,
    children: [
      {
        name: "比价",
        tips: "同品不同规格按单位价排名，支持重量、体积、件数三类",
        keywords: ["price", "比价", "单价", "规格"],
        path: "/price-compare",
        icon: <Icon name="ArrowLeftRight" />,
      },
      {
        name: "AA 分摊",
        tips: "一行人的花费按人头均摊，算出谁该收谁该付",
        keywords: ["split", "aa", "分摊", "账单", "记账"],
        path: "/aa-split",
        icon: <Icon name="Shuffle" />,
      },
      {
        name: "时间戳",
        tips: "Unix 时间戳与日期时间互转，自动识别秒和毫秒",
        keywords: ["timestamp", "时间", "日期", "date"],
        path: "/timestamp",
        icon: <Icon name="Clock" />,
      },
      {
        name: "单位换算",
        tips: "网络速率与气压单位换算，支持 bps、B/s、bar、psi、kPa、MPa",
        keywords: ["transform", "单位", "气压", "网速", "带宽", "convert"],
        path: "/transform",
        icon: <Icon name="Repeat" />,
      },
    ],
  },
];
