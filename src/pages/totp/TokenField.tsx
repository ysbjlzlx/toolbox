import { Button } from "@workspace/ui/components/button";
import { cn } from "@workspace/ui/lib/utils";
import { type FC, useEffect, useState } from "react";
import { useCopyToClipboard } from "usehooks-ts";

import { Icon } from "@/components/Icon";

interface Props {
  token: string;
  remaining: number;
  percent: number;
}

/** 验证码展示：等宽大字号 + 剩余时间进度条 + 一键复制 */
export const TokenField: FC<Props> = ({ token, remaining, percent }) => {
  const [, copy] = useCopyToClipboard();
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const display = token.length === 6 ? `${token.slice(0, 3)} ${token.slice(3)}` : "— — —";

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <span
          className={cn(
            "font-mono text-3xl font-semibold tracking-[0.2em] tabular-nums",
            !token && "text-muted-foreground",
          )}
        >
          {display}
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            if (!token) {
              return;
            }
            copy(token).then(() => setCopied(true));
          }}
          disabled={!token}
        >
          <Icon name="Copy" className="h-3.5 w-3.5" />
          {copied ? "已复制" : "复制"}
        </Button>
      </div>

      {token ? (
        <div className="flex items-center gap-2">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-[width] duration-500 ease-linear"
              style={{ width: `${percent}%` }}
            />
          </div>
          <span className="w-10 text-right text-xs text-muted-foreground tabular-nums">{remaining}s</span>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">填写合法的 Issuer 与 Secret 后显示验证码</p>
      )}
    </div>
  );
};
