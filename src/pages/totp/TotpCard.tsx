import { Button } from "@workspace/ui/components/button";
import type { TOTP } from "otpauth";
import { QRCodeSVG } from "qrcode.react";
import type { FC } from "react";
import { useCopyToClipboard } from "usehooks-ts";

import { Icon } from "@/components/ui/Icon";

import { TokenField } from "./TokenField";

interface Props {
  totp: TOTP | null;
  token: string;
  remaining: number;
  percent: number;
}

export const TotpCard: FC<Props> = ({ totp, token, remaining, percent }) => {
  const [, copy] = useCopyToClipboard();
  const uri = totp?.toString() ?? "";

  return (
    <div className="flex flex-col gap-4">
      <TokenField token={token} remaining={remaining} percent={percent} />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="bg-white p-2">
          {uri ? (
            <QRCodeSVG value={uri} size={112} level="M" />
          ) : (
            <div className="flex h-28 w-28 items-center justify-center border border-dashed border-muted-foreground/30 text-xs text-muted-foreground">
              暂无
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="text-xs text-muted-foreground">otpauth 链接，可用于导入其他验证器</div>
          <div className="max-h-20 overflow-y-auto rounded-md border bg-muted/50 p-2 font-mono text-xs break-all">
            {uri || "填写 Issuer 与 Secret 后自动生成"}
          </div>
          <Button variant="outline" size="sm" className="self-start" disabled={!uri} onClick={() => copy(uri)}>
            <Icon name="Copy" className="h-3.5 w-3.5" />
            复制链接
          </Button>
        </div>
      </div>
    </div>
  );
};
