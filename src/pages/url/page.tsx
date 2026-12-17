import { Card, CardContent } from "@workspace/ui/components/card";
import { Textarea } from "@workspace/ui/components/textarea";
import { useLocalStorageState } from "ahooks";
import type { FC } from "react";
import { useMemo } from "react";

import InputCopyable from "@/components/InputCopyable.tsx";
import PageContainer from "@/components/PageContainer";

export const Component: FC = () => {
  // 刷新后保留上次输入，和 Hash、时间戳等页保持一致
  const [input, setInput] = useLocalStorageState<string>("url:input", { defaultValue: "" });

  const result = useMemo(() => {
    if (!input) {
      return { encoded: "", decoded: "", decodeError: false };
    }

    let decoded = "";
    let decodeError = false;

    try {
      decoded = decodeURIComponent(input);
    } catch {
      decodeError = true;
    }

    return { encoded: encodeURIComponent(input), decoded, decodeError };
  }, [input]);

  return (
    <PageContainer size="narrow">
      <Card>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Textarea
              value={input}
              placeholder="输入 URL 或需要编码 / 解码的文本"
              className="min-h-32 font-mono text-sm"
              onChange={(event) => {
                setInput(event.target.value);
              }}
            />
            <p className="text-right text-xs text-muted-foreground tabular-nums">{input.length} 字符</p>
          </div>

          <div className="-mx-3 divide-y divide-border">
            <InputCopyable
              tag="编码"
              value={result.encoded}
              emptyText="输入内容后实时编码"
              className="hover:bg-transparent"
            />
            <InputCopyable
              tag="解码"
              value={result.decodeError ? "" : result.decoded}
              emptyText={result.decodeError ? "输入不是合法的 URL 编码字符串" : "输入内容后实时解码"}
              className="hover:bg-transparent"
            />
          </div>
        </CardContent>
      </Card>
    </PageContainer>
  );
};
