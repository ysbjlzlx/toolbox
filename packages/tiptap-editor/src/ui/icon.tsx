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

/** 只注册实际用到的图标，避免整包引入把全部图标打进产物 */
const ICON_MAP = {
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
};

export type IconName = keyof typeof ICON_MAP;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Component = ICON_MAP[name];
  return <Component className={className} aria-hidden />;
}
