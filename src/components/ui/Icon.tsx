import {
  ChevronDown,
  Code,
  CodeXml,
  Copy,
  Highlighter,
  Italic,
  LetterB,
  Link,
  List,
  ListOrdered,
  Pilcrow,
  Quote,
  Strikethrough,
  Subscript,
  Superscript,
  Underline,
} from "lucide-react";
import { cn } from "@/lib/utils";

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
} as const;

export type IconName = keyof typeof ICON_MAP;

export type IconProps = {
  name: IconName;
  className?: string;
  strokeWidth?: number;
  onClick?: () => void;
};

 const Icon = ({ name, className, strokeWidth = 2.5, onClick }: IconProps) => {
  const IconComponent = ICON_MAP[name];

  return <IconComponent className={cn("h-4 w-4", className)} strokeWidth={strokeWidth} onClick={onClick} />;
};

 export {Icon};
