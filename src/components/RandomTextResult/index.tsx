"use client";

import { Button } from "@workspace/ui/components/button";
import type { FC } from "react";
import { useBoolean, useCopyToClipboard } from "usehooks-ts";

import { Icon } from "@/components/Icon";

interface Props {
  text: string | undefined;
  onClickRefreshBtn?: () => void;
  copyBtnText?: string;
  refreshBtnText?: string;
}

export const RandomTextResult: FC<Props> = ({ text, onClickRefreshBtn, copyBtnText, refreshBtnText }) => {
  const { value: copied, setTrue, setFalse } = useBoolean(false);
  const [_ignored, copy] = useCopyToClipboard();

  const onClickCopyBtn = () => {
    if (text && text.length > 0) {
      copy(text).then(() => {
        setTrue();
        setTimeout(() => {
          setFalse();
        }, 2000);
      });
    }
  };

  return (
    <div className="flex items-start gap-2">
      <div className="flex min-h-24 min-w-0 flex-1 items-center justify-center rounded-lg border bg-muted/30 px-4 py-4 text-center">
        <span className="font-mono text-base leading-6 font-semibold break-all text-foreground sm:text-lg">{text}</span>
      </div>
      <div className="flex shrink-0 flex-col gap-2">
        <Button size="icon" aria-label={copyBtnText || "复制"} title={copyBtnText || "复制"} onClick={onClickCopyBtn}>
          <Icon name={copied ? "Check" : "Copy"} />
        </Button>
        {onClickRefreshBtn ? (
          <Button
            variant="outline"
            size="icon"
            aria-label={refreshBtnText || "刷新"}
            title={refreshBtnText || "刷新"}
            onClick={onClickRefreshBtn}
          >
            <Icon name="RefreshCcw" />
          </Button>
        ) : null}
      </div>
    </div>
  );
};
