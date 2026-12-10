import { Button } from "@workspace/ui/components/button";
import type { ComponentProps, FC, ReactNode } from "react";
import { useEffect, useState } from "react";
import { useCopyToClipboard } from "usehooks-ts";

import { Icon } from "@/components/ui/Icon";

interface Props extends Omit<ComponentProps<typeof Button>, "children"> {
  text?: string | null;
  children?: ReactNode;
  /** 是否显示复制图标，默认显示 */
  icon?: boolean;
}

const CopyTextButton: FC<Props> = ({ text, children, icon = true, variant = "outline", size = "sm", ...props }) => {
  const [, copy] = useCopyToClipboard();
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const onClick = () => {
    if (!text) {
      return;
    }
    copy(text).then(() => setCopied(true));
  };

  return (
    <Button variant={variant} size={size} aria-label={children ? undefined : "复制"} onClick={onClick} {...props}>
      {icon ? <Icon name={copied && !children ? "Check" : "Copy"} className="h-3.5 w-3.5" /> : null}
      {copied && children ? "已复制" : children}
    </Button>
  );
};

export default CopyTextButton;
