import { Button } from "@workspace/ui/components/button";
import { Card, CardContent } from "@workspace/ui/components/card";
import { Tabs, TabsList, TabsTrigger } from "@workspace/ui/components/tabs";
import { Textarea } from "@workspace/ui/components/textarea";
import { useCallback, useState } from "react";

import PageContainer from "@/components/PageContainer";
import TextResultBox from "@/components/TextResultBox.tsx";
import type { BaseType } from "@/lib/BaseEncoder.ts";
import { decode as baseDecode, encode as baseEncode } from "@/lib/BaseEncoder.ts";

const typeOptions: { label: string; value: BaseType }[] = [
  { label: "Base16", value: "base-16" },
  { label: "Base32", value: "base-32" },
  { label: "Base36", value: "base-36" },
  { label: "Base58", value: "base-58" },
  { label: "Base64", value: "base-64" },
];

export const Component = () => {
  const [type, setType] = useState<BaseType>("base-64");
  const [plain, setPlain] = useState<string>("");
  const [target, setTarget] = useState<string>("");

  const encode = useCallback(() => {
    setTarget(baseEncode(type, plain));
  }, [type, plain]);

  const decode = useCallback(() => {
    setTarget(baseDecode(type, plain));
  }, [type, plain]);

  return (
    <PageContainer size="narrow">
      <Card>
        <CardContent className="flex flex-col gap-4">
          <Tabs value={type} onValueChange={(value) => setType(value as BaseType)}>
            <TabsList className="w-full">
              {typeOptions.map((item) => (
                <TabsTrigger key={item.value} value={item.value} className="flex-1">
                  {item.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <div className="flex flex-col gap-1.5">
            <Textarea
              value={plain}
              onChange={(event) => setPlain(event.target.value)}
              placeholder="输入要编码或解码的文本"
              className="min-h-32 font-mono text-sm"
            />
            <p className="text-right text-xs text-muted-foreground tabular-nums">{plain.length} 字符</p>
          </div>

          <div className="flex gap-2">
            <Button onClick={encode}>编码</Button>
            <Button variant="outline" onClick={decode}>
              解码
            </Button>
          </div>

          <TextResultBox title="结果" text={target} />
        </CardContent>
      </Card>
    </PageContainer>
  );
};
