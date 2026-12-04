import { useState } from "react";
import type { IAceOptions, ICommand } from "react-ace";
import AceEditor from "react-ace";

import "ace-builds/src-noconflict/ext-searchbox";
import "ace-builds/src-noconflict/mode-groovy";
import "ace-builds/src-noconflict/mode-json";
import "ace-builds/src-noconflict/mode-json5";
import "ace-builds/src-noconflict/mode-xml";
import "ace-builds/src-noconflict/mode-yaml";
import "ace-builds/src-noconflict/theme-monokai";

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

export const Component = () => {
  const [options, setOptions] = useState<IAceOptions>({
    useWorker: false,
    showLineNumbers: true,
    tabSize: 2,
    wrap: true,
    fontSize: 14,
    theme: "ace/theme/monokai",
  });
  const [code, setCode] = useState<string>("");
  const [model, setModel] = useState<string>("json");

  const commands: ICommand[] = [
    {
      name: "formatter",
      bindKey: { win: "Ctrl-Alt-L", mac: "Command-Option-L" },
      exec: (editor) => {
        format(editor.getValue(), model as parser).then((result: string) => {
          setCode(result);
        });
      },
    },
  ];

  const runFormat = () => {
    format(code, model as parser).then((result: string) => {
      setCode(result);
    });
  };

  return (
    <PageContainer size="wide" className="overflow-hidden">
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
              checked={options.wrap}
              onCheckedChange={(checked) => {
                setOptions({ ...options, wrap: Boolean(checked) });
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
        <AceEditor
          width="100%"
          height="100%"
          mode={model}
          onChange={setCode}
          name="UNIQUE_ID_OF_DIV"
          setOptions={options}
          editorProps={{ $blockScrolling: true }}
          value={code}
          commands={commands}
        />
      </div>
    </PageContainer>
  );
};
