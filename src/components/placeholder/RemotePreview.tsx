import { Button, Input, Typography } from "antd";
import type { FC } from "react";
import { useState } from "react";

import CopyTextButton from "@/components/CopyTextButton";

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
  const failed = failedUrl === url;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex min-h-40 items-center justify-center rounded-lg border border-dashed p-4">
        {failed ? (
          <Typography.Text type="danger">图片加载失败，该服务可能暂时不可用</Typography.Text>
        ) : (
          <img
            src={url}
            alt={text || "placeholder"}
            className="max-h-[360px] max-w-full object-contain"
            onError={() => setFailedUrl(url)}
          />
        )}
      </div>

      <div className="flex items-center gap-2">
        <Input value={url} readOnly className="flex-1" onFocus={(event) => event.target.select()} />
        <CopyTextButton text={url}>复制</CopyTextButton>
        <Button href={url} target="_blank" rel="noreferrer">
          打开
        </Button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>
          实际尺寸 {width} × {height}
        </span>
        {note ? <span className="text-amber-600">{note}</span> : null}
      </div>
    </div>
  );
};

export default RemotePreview;
