import { Button } from "@workspace/ui/components/button";
import { Card, CardContent } from "@workspace/ui/components/card";
import { Textarea } from "@workspace/ui/components/textarea";
import type { FC } from "react";
import { useState } from "react";

import PageContainer from "@/components/PageContainer";
import TextResultBox from "@/components/TextResultBox.tsx";

export const Component: FC = () => {
  const [uri, setUri] = useState<string>("");
  const [encodedURI, setEncodedURI] = useState<string>("");

  const handleEncodeURIComponent = () => {
    setEncodedURI(encodeURIComponent(uri));
  };

  const handleDecodeURIComponent = () => {
    setEncodedURI(decodeURIComponent(uri));
  };

  return (
    <PageContainer size="narrow">
      <Card>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Textarea
              value={uri}
              placeholder="输入 URL 或需要编码的文本"
              className="min-h-32 font-mono text-sm"
              onChange={(e) => {
                setUri(e.target.value);
              }}
            />
            <p className="text-right text-xs text-muted-foreground tabular-nums">{uri.length} 字符</p>
          </div>

          <div className="flex gap-2">
            <Button onClick={handleEncodeURIComponent}>编码</Button>
            <Button variant="outline" onClick={handleDecodeURIComponent}>
              解码
            </Button>
          </div>

          <TextResultBox title="结果" text={encodedURI} />
        </CardContent>
      </Card>
    </PageContainer>
  );
};
