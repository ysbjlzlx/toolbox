import XMLBuilder from "fast-xml-builder";
import { XMLParser } from "fast-xml-parser";
import * as LosslessJSON from "lossless-json";
import { useState } from "react";
import type { IAceOptions } from "react-ace";
import AceEditor from "react-ace";
import YAML from "yaml";

import PageContainer from "@/components/PageContainer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Icon } from "@/components/ui/Icon.tsx";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "@/utils/formatter.ts";

import "ace-builds/src-noconflict/ext-searchbox";
import "ace-builds/src-noconflict/mode-json";
import "ace-builds/src-noconflict/mode-xml";
import "ace-builds/src-noconflict/mode-yaml";
import "ace-builds/src-noconflict/theme-monokai";

const typeOptions = [
  { label: "JSON", value: "json" },
  { label: "YAML", value: "yaml" },
  { label: "XML", value: "xml" },
];

const options: IAceOptions = {
  useWorker: false,
  tabSize: 2,
  wrap: true,
  showLineNumbers: true,
};

const targetAceEditorOptions: IAceOptions = {
  useWorker: false,
  tabSize: 2,
  wrap: true,
  showLineNumbers: true,
};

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
    <PageContainer size="wide" className="overflow-hidden">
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
        <AceEditor
          mode={sourceType}
          theme="monokai"
          width="100%"
          height=""
          className="h-full rounded-lg border"
          setOptions={options}
          value={sourceValue}
          onChange={setSourceValue}
        />
        <AceEditor
          mode={targetType}
          theme="monokai"
          width="100%"
          height=""
          className="h-full rounded-lg border"
          setOptions={targetAceEditorOptions}
          value={targetValue}
          onChange={setTargetValue}
        />
      </div>
    </PageContainer>
  );
};
