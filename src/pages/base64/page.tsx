import { Tabs, TabsList, TabsTrigger } from "@workspace/ui/components/tabs";
import { Textarea } from "@workspace/ui/components/textarea";
import { useLocalStorageState } from "ahooks";
import { useMemo } from "react";

import CopyTextButton from "@/components/CopyTextButton";
import { ConversionLayout, ToolPage, ToolPanel } from "@/components/ToolPage";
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
    <ToolPage title="Base-X 编解码" description="Base16 / 32 / 36 / 58 / 64 互转，输入后实时出结果">
      <ConversionLayout>
        <ToolPanel title="输入">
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

          <Tabs
            value={direction}
            onValueChange={(value) => {
              setDirection(value === "decode" ? "decode" : "encode");
            }}
          >
            <TabsList className="w-fit">
              <TabsTrigger value="encode">编码</TabsTrigger>
              <TabsTrigger value="decode">解码</TabsTrigger>
            </TabsList>
          </Tabs>

          <Textarea
            value={plain}
            onChange={(event) => {
              setPlain(event.target.value);
            }}
            placeholder={direction === "encode" ? "输入要编码的文本" : "输入要解码的字符串"}
            className="min-h-56 font-mono text-sm"
          />
          <p className="text-right text-xs text-muted-foreground tabular-nums">{plain.length} 字符</p>
        </ToolPanel>

        <ToolPanel
          title={direction === "encode" ? "编码结果" : "解码结果"}
          actions={
            <CopyTextButton text={result.text} variant="ghost" size="icon-sm" className="text-muted-foreground" />
          }
        >
          {result.error ? (
            <p className="rounded-lg bg-destructive/10 px-3 py-2 text-xs text-destructive">{result.error}</p>
          ) : (
            <div className="min-h-56 rounded-lg bg-muted/40 p-3 font-mono text-sm break-all whitespace-pre-wrap select-all">
              {result.text || (
                <span className="text-muted-foreground">
                  {direction === "encode" ? "输入文本后实时编码" : "输入编码字符串后实时解码"}
                </span>
              )}
            </div>
          )}
          <p className="text-right text-xs text-muted-foreground tabular-nums">{result.text.length} 字符</p>
        </ToolPanel>
      </ConversionLayout>
    </ToolPage>
  );
};
