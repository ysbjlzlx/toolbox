import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import copy from "copy-to-clipboard";
import type { FC } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Icon } from "@/components/ui/Icon.tsx";

import PreviewStage from "./PreviewStage.tsx";

type Props = {
  url: string;
  width: number;
  height: number;
  text: string;
  note?: string;
};

const RemotePreview: FC<Props> = ({ url, width, height, text, note }) => {
  // 记录失败的那条 URL，换参数后自然恢复，不需要额外的 effect
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const failed = failedUrl === url;

  useEffect(
    () => () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    },
    [],
  );

  const onCopy = useCallback(async () => {
    const copiedOk = await copy(url, { format: "text/plain" });
    if (!copiedOk) {
      return;
    }
    setCopied(true);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => setCopied(false), 1500);
  }, [url]);

  return (
    <div className="flex flex-col gap-3">
      <PreviewStage>
        {failed ? (
          <span className="text-xs text-destructive">图片加载失败，该服务可能暂时不可用</span>
        ) : (
          <img
            src={url}
            alt={text || "placeholder"}
            className="max-h-full max-w-full object-contain shadow-sm"
            onError={() => setFailedUrl(url)}
          />
        )}
      </PreviewStage>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <Input value={url} readOnly className="flex-1 font-mono text-xs" onFocus={(event) => event.target.select()} />
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            className="flex-1 sm:flex-none"
            onClick={() => {
              void onCopy();
            }}
          >
            <Icon name="Copy" />
            {copied ? "已复制" : "复制"}
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="flex-1 sm:flex-none"
            onClick={() => window.open(url, "_blank", "noreferrer")}
          >
            <Icon name="Link" />
            打开
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>
          {width} × {height}
        </span>
        {note ? <span className="text-amber-600">{note}</span> : null}
      </div>
    </div>
  );
};

export default RemotePreview;
