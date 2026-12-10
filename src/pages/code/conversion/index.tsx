import { Button } from "@workspace/ui/components/button";
import { Card, CardContent } from "@workspace/ui/components/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import XMLBuilder from "fast-xml-builder";
import { XMLParser } from "fast-xml-parser";
import * as LosslessJSON from "lossless-json";
import { useState } from "react";
import YAML from "yaml";

import { CodeEditor } from "@/components/monaco-editor/CodeEditor.tsx";
import PageContainer from "@/components/PageContainer";
import { Icon } from "@/components/ui/Icon.tsx";
import { format } from "@/utils/formatter.ts";

const typeOptions = [
  { label: "JSON", value: "json" },
  { label: "YAML", value: "yaml" },
  { label: "XML", value: "xml" },
];

export const Component = () => {
  const [sourceType, setSourceType] = useState<string>("json");
  const [targetType, setTargetType] = useState<string>("yaml");
  const [sourceValue, setSourceValue] = useState<string>("");
  const [targetValue, setTargetValue] = useState<string>("");

  const onClickSyncAltBtn = () => {
    const targetTypeTmp = targetType;
    setTargetType(sourceType);
    setSourceType(targetTypeTmp);
  };

  const onClickConversionBtn = () => {
    if (sourceValue === undefined || sourceValue === "") {
      return;
    }

    let sourceObj = null;

    // 解析 source
    try {
      if (sourceType === "json") {
        sourceObj = LosslessJSON.parse(sourceValue, null, LosslessJSON.parseNumberAndBigInt);
      } else if (sourceType === "yaml") {
        sourceObj = YAML.parse(sourceValue, { intAsBigInt: true });
      } else if (sourceType === "xml") {
        const xmlParser = new XMLParser();
        sourceObj = xmlParser.parse(sourceValue);
      }
    } catch (e) {
      alert(e);
    }

    // 设置 target
    try {
      if (targetType === "yaml") {
        format(YAML.stringify(sourceObj), "yaml").then((val) => {
          setTargetValue(val);
        });
      } else if (targetType === "json") {
        format(LosslessJSON.stringify(sourceObj) || "", "json").then((val) => {
          setTargetValue(val);
        });
      } else if (targetType === "xml") {
        const xmlBuilder = new XMLBuilder({
          ignoreAttributes: false,
          format: true,
          oneListGroup: true,
          suppressEmptyNode: true,
        });
        setTargetValue(xmlBuilder.build(sourceObj));
      }
    } catch (e) {
      alert(e);
    }
  };

  return (
    <PageContainer size="wide" fill>
      <Card className="shrink-0">
        <CardContent className="flex flex-wrap items-center gap-3">
          <Select items={typeOptions} value={sourceType} onValueChange={(value) => setSourceType(value ?? "json")}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="源格式" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {typeOptions.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <Button variant="outline" size="icon" aria-label="交换源与目标格式" onClick={onClickSyncAltBtn}>
            <Icon name="ArrowLeftRight" />
          </Button>

          <Select items={typeOptions} value={targetType} onValueChange={(value) => setTargetType(value ?? "yaml")}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="目标格式" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {typeOptions.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <Button onClick={onClickConversionBtn}>转换</Button>
        </CardContent>
      </Card>

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 md:grid-cols-2">
        <div className="min-h-0 overflow-hidden rounded-lg border">
          <CodeEditor value={sourceValue} onChange={setSourceValue} language={sourceType} />
        </div>
        <div className="min-h-0 overflow-hidden rounded-lg border">
          <CodeEditor value={targetValue} onChange={setTargetValue} language={targetType} />
        </div>
      </div>
    </PageContainer>
  );
};
