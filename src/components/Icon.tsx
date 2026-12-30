import { cn } from "@workspace/ui/lib/utils";
import {
  ArrowLeftRight,
  Calculator,
  Check,
  ChevronDown,
  Code,
  CodeXml,
  Clock,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileBraces,
  FileDiff,
  FilePen,
  GitBranch,
  Hash,
  Highlighter,
  History,
  Image,
  Italic,
  KeyRound,
  LetterB,
  Link,
  List,
  ListOrdered,
  MessageCircle,
  Pen,
  Pilcrow,
  Plus,
  QrCode,
  Quote,
  RefreshCcw,
  Repeat,
  Search,
  ShieldCheck,
  Shuffle,
  Strikethrough,
  Subscript,
  Superscript,
  Tag,
  Timer,
  Trash2,
  Underline,
  Upload,
  WholeWord,
  Wifi,
  X,
} from "lucide-react";

/** 只注册实际用到的图标，避免 `import { icons }` 把全部图标打进产物 */
const ICON_MAP = {
  Pilcrow,
  ChevronDown,
  LetterB,
  Italic,
  Code,
  Superscript,
  Subscript,
  Strikethrough,
  Highlighter,
  Underline,
  Link,
  List,
  ListOrdered,
  Quote,
  CodeXml,
  Copy,
  Check,
  Download,
  Image,
  Pen,
  RefreshCcw,
  ShieldCheck,
  Shuffle,
  Timer,
  Upload,
  WholeWord,
  X,
  // 菜单：JSON / Diff / 文本编辑器 / 换算 / 交换
  FileBraces,
  FileDiff,
  FilePen,
  Repeat,
  ArrowLeftRight,
  // 页面：TOTP
  Plus,
  Search,
  Trash2,
  // 页面：QRCode
  Eye,
  EyeOff,
  History,
  Wifi,
  // 导航
  GitBranch,
  MessageCircle,
  Tag,
  Clock,
  Calculator,
  Hash,
  KeyRound,
  QrCode,
} as const;

export type IconName = keyof typeof ICON_MAP;

export type IconProps = {
  name: IconName;
  className?: string;
  strokeWidth?: number;
  onClick?: () => void;
};

const Icon = ({ name, className, strokeWidth = 1.75, onClick }: IconProps) => {
  const IconComponent = ICON_MAP[name];

  return <IconComponent className={cn("h-4 w-4", className)} strokeWidth={strokeWidth} onClick={onClick} />;
};

export { Icon };
