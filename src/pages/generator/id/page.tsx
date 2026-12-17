import { createId } from "@paralleldrive/cuid2";
import { TwitterSnowflake } from "@sapphire/snowflake";
import { Button } from "@workspace/ui/components/button";
import { Card, CardContent } from "@workspace/ui/components/card";
import { Tabs, TabsList, TabsTrigger } from "@workspace/ui/components/tabs";
import { useLocalStorageState } from "ahooks";
import ObjectID from "bson-objectid";
import { nanoid } from "nanoid";
import type { FC } from "react";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

import PageContainer from "@/components/PageContainer";
import TextResultBox from "@/components/TextResultBox.tsx";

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
    <PageContainer size="narrow">
      <Card>
        <CardContent className="flex flex-col gap-4">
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

          <TextResultBox title="结果" text={result} />
        </CardContent>
      </Card>
    </PageContainer>
  );
};
