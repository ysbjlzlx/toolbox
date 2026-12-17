import { Card, CardContent } from "@workspace/ui/components/card";
import { Tabs, TabsList, TabsTrigger } from "@workspace/ui/components/tabs";
import { Textarea } from "@workspace/ui/components/textarea";
import { cn } from "@workspace/ui/lib/utils";
import { useLocalStorageState } from "ahooks";
import { useMemo } from "react";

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

type Direction = "encode" | "decode";

const directionOptions: { label: string; value: Direction }[] = [
  { label: "编码", value: "encode" },
  { label: "解码", value: "decode" },
];

export const Component = () => {
  const [storedType, setType] = useLocalStorageState<string>("base64:type", { defaultValue: "base-64" });
  const [storedDirection, setDirection] = useLocalStorageState<string>("base64:direction", {
    defaultValue: "encode",
  });
  const [plain, setPlain] = useLocalStorageState<string>("base64:input", { defaultValue: "" });

  // 本地数据可能被改坏，兜底到默认选项
  const type: BaseType = typeOptions.some((item) => item.value === storedType) ? (storedType as BaseType) : "base-64";
  const direction: Direction = storedDirection === "decode" ? "decode" : "encode";

  // 编码 / 解码都是纯计算，改输入和方向立刻出结果
  const result = useMemo(() => {
    if (!plain) {
      return { text: "", error: "" };
    }

    try {
      const text = direction === "encode" ? baseEncode(type, plain) : baseDecode(type, plain);
      return { text, error: "" };
    } catch {
      return { text: "", error: "解码失败：输入不是合法的编码字符串" };
    }
  }, [direction, plain, type]);

  return (
    <PageContainer size="narrow">
      <Card>
        <CardContent className="flex flex-col gap-4">
          <Tabs
            value={type}
            onValueChange={(value) => {
              setType(value);
            }}
          >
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
              onChange={(event) => {
                setPlain(event.target.value);
              }}
              placeholder="输入要编码或解码的文本"
              className="min-h-32 font-mono text-sm"
            />
            <p className="text-right text-xs text-muted-foreground tabular-nums">{plain.length} 字符</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex w-fit rounded-full border border-border bg-muted/40 p-0.5">
              {directionOptions.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={direction === item.value}
                  onClick={() => {
                    setDirection(item.value);
                  }}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs transition-colors",
                    direction === item.value
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
            {result.error ? <span className="text-xs text-destructive">{result.error}</span> : null}
          </div>

          <TextResultBox title={direction === "encode" ? "编码结果" : "解码结果"} text={result.text} />
        </CardContent>
      </Card>
    </PageContainer>
  );
};
