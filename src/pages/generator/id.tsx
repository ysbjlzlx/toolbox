import { createId } from "@paralleldrive/cuid2";
import { Field, FieldContent, FieldDescription, FieldLabel } from "@workspace/ui/components/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import { useLocalStorageState } from "ahooks";
import { nanoid } from "nanoid";
import type { FC } from "react";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

import { RandomTextResult } from "@/components/RandomTextResult";

type IdType = "cuid" | "nanoid" | "uuid";

const options: { label: string; value: IdType; description: string }[] = [
  { label: "Cuid2", value: "cuid", description: "抗碰撞、不可猜测的短 ID" },
  { label: "Nano ID", value: "nanoid", description: "21 位 URL 安全随机字符串" },
  { label: "UUID", value: "uuid", description: "标准 UUID v4" },
];

const generate = (type: IdType): string => {
  switch (type) {
    case "cuid":
      return createId();
    case "nanoid":
      return nanoid();
    case "uuid":
      return uuidv4();
    default:
      return "";
  }
};

export const IdGenerator: FC = () => {
  const [storedType, setType] = useLocalStorageState<string>("id:type", { defaultValue: "cuid" });
  // 本地数据可能被改坏，兜底到 Cuid2
  const type: IdType = options.some((item) => item.value === storedType) ? (storedType as IdType) : "cuid";
  const current = options.find((item) => item.value === type) ?? options[0];
  const [result, setResult] = useState<string>(() => generate(type));

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[360px_minmax(0,1fr)]">
      <div className="flex flex-col gap-4">
        <Field>
          <FieldLabel htmlFor="id-type">类型</FieldLabel>
          <Select
            items={options}
            value={type}
            onValueChange={(value) => {
              const next = value as IdType;
              setType(next);
              setResult(generate(next));
            }}
          >
            <SelectTrigger id="id-type" className="w-full">
              <SelectValue placeholder="类型" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {options.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <FieldDescription>{current.description}</FieldDescription>
        </Field>
      </div>

      <Field>
        <FieldLabel>生成 ID</FieldLabel>
        <FieldContent>
          <RandomTextResult
            text={result}
            copyBtnText="复制 ID"
            refreshBtnText="刷新 ID"
            onClickRefreshBtn={() => {
              setResult(generate(type));
            }}
          />
          <FieldDescription>{`${current.label} · 每次刷新重新生成`}</FieldDescription>
        </FieldContent>
      </Field>
    </div>
  );
};
