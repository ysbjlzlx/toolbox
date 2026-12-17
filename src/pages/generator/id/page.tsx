import { createId } from "@paralleldrive/cuid2";
import { TwitterSnowflake } from "@sapphire/snowflake";
import { Button } from "@workspace/ui/components/button";
import { Tabs, TabsList, TabsTrigger } from "@workspace/ui/components/tabs";
import { useLocalStorageState } from "ahooks";
import ObjectID from "bson-objectid";
import { nanoid } from "nanoid";
import type { FC } from "react";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

import CopyTextButton from "@/components/CopyTextButton";
import { ToolPage, ToolPanel } from "@/components/ToolPage";

type IdType = "cuid" | "objectid" | "nanoid" | "uuid" | "snowflakeid";

const options: { label: string; value: IdType }[] = [
  { label: "Cuid2", value: "cuid" },
  { label: "BSON ObjectID", value: "objectid" },
  { label: "Nano ID", value: "nanoid" },
  { label: "UUID", value: "uuid" },
  { label: "Snowflake ID", value: "snowflakeid" },
];

const generate = (type: IdType): string => {
  switch (type) {
    case "cuid":
      return createId();
    case "objectid":
      return ObjectID().toHexString();
    case "nanoid":
      return nanoid();
    case "uuid":
      return uuidv4();
    case "snowflakeid":
      return TwitterSnowflake.generate().toString();
    default:
      return "";
  }
};

export const Component: FC = () => {
  const [storedType, setType] = useLocalStorageState<string>("id:type", { defaultValue: "cuid" });
  // 本地数据可能被改坏，兜底到 Cuid2
  const type: IdType = options.some((item) => item.value === storedType) ? (storedType as IdType) : "cuid";
  const [result, setResult] = useState<string>(() => generate(type));

  return (
    <ToolPage size="narrow" title="ID 生成" description="生成 Cuid2、ObjectId、NanoID、UUID、雪花 ID">
      <ToolPanel title="类型">
        <Tabs
          value={type}
          onValueChange={(value) => {
            const next = value as IdType;
            setType(next);
            setResult(generate(next));
          }}
        >
          <TabsList className="w-full">
            {options.map((item) => (
              <TabsTrigger key={item.value} value={item.value} className="flex-1">
                {item.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div>
          <Button onClick={() => setResult(generate(type))}>刷新</Button>
        </div>
      </ToolPanel>

      <ToolPanel
        title="结果"
        actions={<CopyTextButton text={result} variant="ghost" size="icon-sm" className="text-muted-foreground" />}
      >
        <div className="rounded-lg bg-muted/40 p-3 font-mono text-sm break-all select-all">{result}</div>
      </ToolPanel>
    </ToolPage>
  );
};
