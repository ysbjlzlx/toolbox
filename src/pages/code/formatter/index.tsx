import { useEffect, useRef, useState } from "react";

import { CodeEditor } from "@/components/monaco-editor/CodeEditor.tsx";
import PageContainer from "@/components/PageContainer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { FieldLabel } from "@/components/ui/field";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { parser } from "@/utils/formatter.ts";
import { format } from "@/utils/formatter.ts";

const languageOptions = [
  { label: "JSON", value: "json" },
  { label: "JSON5", value: "json5" },
  { label: "YAML", value: "yaml" },
  { label: "XML", value: "xml" },
  { label: "Groovy", value: "groovy" },
];

/** Monaco 没有 Groovy 语法定义，退化为纯文本高亮，格式化仍走 groovy-beautify */
const monacoLanguageMap: Record<string, string> = {
  json: "json",
  json5: "json",
  yaml: "yaml",
  xml: "xml",
  groovy: "plaintext",
};

export const Component = () => {
  const [wrap, setWrap] = useState(true);
  const [code, setCode] = useState<string>("");
  const [model, setModel] = useState<string>("json");

  const runFormat = () => {
    format(code, model as parser).then((result: string) => {
      setCode(result);
    });
  };

  // 快捷键在挂载时绑定一次，靠 ref 读取当前选中的目标语言
  const modelRef = useRef(model);
  useEffect(() => {
    modelRef.current = model;
  }, [model]);

  return (
    <PageContainer size="wide" fill>
      <Card className="shrink-0">
        <CardContent className="flex flex-wrap items-center gap-4">
          <Select
            items={languageOptions}
            value={model}
            onValueChange={(value) => {
              setModel(value ?? "json");
            }}
          >
            <SelectTrigger className="w-40" aria-label="选择语言">
              <SelectValue placeholder="语言" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {languageOptions.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <div className="flex items-center gap-2">
            <Checkbox
              id="formatter-wrap"
              checked={wrap}
              onCheckedChange={(checked) => {
                setWrap(Boolean(checked));
              }}
            />
            <FieldLabel htmlFor="formatter-wrap">自动换行</FieldLabel>
          </div>

          <Button className="ml-auto" onClick={runFormat}>
            格式化
          </Button>
        </CardContent>
      </Card>

      <div className="min-h-0 flex-1 overflow-hidden rounded-lg border">
        <CodeEditor
          value={code}
          onChange={setCode}
          language={monacoLanguageMap[model]}
          wordWrap={wrap}
          onMount={(editor, monaco) => {
            // 保留原 Ace 的格式化快捷键：Cmd/Ctrl + Option/Alt + L
            editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyMod.Alt | monaco.KeyCode.KeyL, () => {
              format(editor.getValue(), modelRef.current as parser).then((result: string) => {
                setCode(result);
              });
            });
          }}
        />
      </div>
    </PageContainer>
  );
};
