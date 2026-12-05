import FileSaver from "file-saver";
import JSON5 from "json5";
import { type ChangeEvent, useCallback, useMemo, useRef, useState } from "react";
import type { IAceOptions } from "react-ace";
import AceEditor from "react-ace";
import * as XLSX from "xlsx";
import "ace-builds/src-noconflict/ext-searchbox";
import "ace-builds/src-noconflict/mode-json";
import "ace-builds/src-noconflict/mode-json5";
import "ace-builds/src-noconflict/theme-textmate";

import PageContainer from "@/components/PageContainer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import DataPreviewTable from "./DataPreviewTable.tsx";

/** 表格预览的最大行数，避免超大文件卡住页面（下载不受影响） */
const PREVIEW_LIMIT = 200;

const aceOptions: IAceOptions = {
  useWorker: false,
  showLineNumbers: true,
  tabSize: 2,
  wrap: true,
  fontSize: 14,
};

const SAMPLE_JSON = `[
  { "name": "张三", "age": 28, "city": "南阳" },
  { "name": "李四", "age": 32, "city": "郑州" }
]`;

type CellValue = string | number | boolean;

/** 单元格取值：对象/数组序列化，null 与 undefined 归空 */
const toCellValue = (value: unknown): CellValue => {
  if (value === null || value === undefined) {
    return "";
  }

  if (typeof value === "object") {
    return JSON.stringify(value);
  }

  return value as CellValue;
};

type ParseResult = {
  columns: string[];
  rows: Record<string, unknown>[];
  error: string | null;
};

/** 把 JSON 数组摊平成「列名 + 行数据」，元素既可以是对象也可以是原始值 */
const buildTable = (input: unknown[]): ParseResult => {
  const isAllObjects = input.every((item) => item !== null && typeof item === "object" && !Array.isArray(item));

  if (isAllObjects) {
    const columns: string[] = [];

    for (const item of input) {
      for (const key of Object.keys(item as Record<string, unknown>)) {
        if (!columns.includes(key)) {
          columns.push(key);
        }
      }
    }

    const rows = input.map((item) => {
      const row: Record<string, unknown> = {};

      for (const column of columns) {
        row[column] = toCellValue((item as Record<string, unknown>)[column]);
      }

      return row;
    });

    return { columns, rows, error: null };
  }

  const rows = input.map((item) => ({ value: toCellValue(item) }));

  return { columns: ["value"], rows, error: null };
};

const parseJson = (text: string): ParseResult => {
  if (text.trim().length === 0) {
    return { columns: [], rows: [], error: null };
  }

  let parsed: unknown;

  try {
    parsed = JSON5.parse(text);
  } catch (error) {
    return {
      columns: [],
      rows: [],
      error: error instanceof Error ? error.message : "JSON 解析失败",
    };
  }

  if (!Array.isArray(parsed)) {
    return {
      columns: [],
      rows: [],
      error: '顶层必须是数组，例如 [{ "name": "张三" }]',
    };
  }

  return buildTable(parsed);
};

const downloadJson = (rows: Record<string, unknown>[]) => {
  const content = JSON.stringify(rows, null, 2);
  const file = new File([content], `${Date.now()}.json`, {
    type: "application/json;charset=utf-8",
  });

  FileSaver.saveAs(file);
};

const downloadExcel = (rows: Record<string, unknown>[], columns: string[]) => {
  const source = rows.map((row) => {
    const item: Record<string, CellValue> = {};

    for (const column of columns) {
      item[column] = toCellValue(row[column]);
    }

    return item;
  });

  const worksheet = XLSX.utils.json_to_sheet(source, { header: columns });
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

  const buffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  FileSaver.saveAs(blob, `${Date.now()}.xlsx`);
};

const ErrorBox = ({ title, description }: { title: string; description: string }) => (
  <div className="rounded-md border border-destructive/40 bg-destructive/5 px-3 py-2 text-sm text-destructive">
    <span className="font-medium">{title}</span>
    <span className="ml-2 break-all text-destructive/80">{description}</span>
  </div>
);

export const Component = () => {
  const [activeKey, setActiveKey] = useState<string>("to-excel");

  // JSON → Excel
  const [jsonText, setJsonText] = useState<string>(SAMPLE_JSON);
  const parsed = useMemo(() => parseJson(jsonText), [jsonText]);

  // Excel → JSON
  const [workbook, setWorkbook] = useState<XLSX.WorkBook | null>(null);
  const [sheetName, setSheetName] = useState<string>("");
  const [fileError, setFileError] = useState<string | null>(null);

  const jsonFileRef = useRef<HTMLInputElement>(null);
  const excelFileRef = useRef<HTMLInputElement>(null);

  const excelRows = useMemo(() => {
    if (!workbook) {
      return [];
    }

    const sheet = workbook.Sheets[sheetName];

    if (!sheet) {
      return [];
    }

    return XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: "" });
  }, [workbook, sheetName]);

  const handleJsonFile = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();

    // oxlint-disable-next-line unicorn/prefer-add-event-listener -- 一次性 FileReader，无需复用监听
    reader.onload = (readerEvent) => {
      setJsonText(String(readerEvent.target?.result ?? ""));
    };

    reader.readAsText(file, "utf-8");
    // 允许重复选择同一个文件
    event.target.value = "";
  }, []);

  const handleExcelFile = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();
    // CSV 直接按 UTF-8 文本解析，否则中文会乱码
    const isCsv = file.name.toLowerCase().endsWith(".csv");

    // oxlint-disable-next-line unicorn/prefer-add-event-listener -- 一次性 FileReader，无需复用监听
    reader.onload = (readerEvent) => {
      try {
        const result = readerEvent.target?.result;
        const nextWorkbook = isCsv
          ? XLSX.read(String(result ?? ""), { type: "string" })
          : XLSX.read(new Uint8Array(result as ArrayBuffer), { type: "array" });

        setWorkbook(nextWorkbook);
        setSheetName(nextWorkbook.SheetNames[0] ?? "");
        setFileError(null);
      } catch (error) {
        setWorkbook(null);
        setSheetName("");
        setFileError(error instanceof Error ? error.message : "无法解析该文件");
      }
    };

    // oxlint-disable-next-line unicorn/prefer-add-event-listener -- 一次性 FileReader，无需复用监听
    reader.onerror = () => {
      setFileError("文件读取失败");
    };

    if (isCsv) {
      reader.readAsText(file, "utf-8");
    } else {
      reader.readAsArrayBuffer(file);
    }
    event.target.value = "";
  }, []);

  const previewRows = useMemo(() => parsed.rows.slice(0, PREVIEW_LIMIT), [parsed.rows]);

  const excelColumns = useMemo(() => {
    const first = excelRows[0];

    return first ? Object.keys(first) : [];
  }, [excelRows]);

  const jsonResult = useMemo(() => (excelRows.length > 0 ? JSON.stringify(excelRows, null, 2) : ""), [excelRows]);

  return (
    <PageContainer size="wide">
      <Card>
        <CardContent>
          <Tabs value={activeKey} onValueChange={setActiveKey}>
            <TabsList className="w-full">
              <TabsTrigger value="to-excel" className="flex-1">
                JSON → Excel
              </TabsTrigger>
              <TabsTrigger value="to-json" className="flex-1">
                Excel → JSON
              </TabsTrigger>
            </TabsList>

            <TabsContent value="to-excel" className="flex flex-col gap-3 pt-3">
              <div className="flex flex-wrap items-center gap-2">
                <input ref={jsonFileRef} type="file" accept=".json,.txt" className="hidden" onChange={handleJsonFile} />
                <Button variant="outline" onClick={() => jsonFileRef.current?.click()}>
                  上传 JSON 文件
                </Button>
                <Button
                  disabled={parsed.rows.length === 0}
                  onClick={() => {
                    downloadExcel(parsed.rows, parsed.columns);
                  }}
                >
                  下载 Excel
                </Button>
                <span className="text-sm text-muted-foreground">
                  {parsed.rows.length} 行 · {parsed.columns.length} 列
                </span>
              </div>

              {parsed.error !== null ? <ErrorBox title="JSON 解析失败" description={parsed.error} /> : null}

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="min-w-0">
                  <div className="mb-1 text-xs text-muted-foreground">
                    JSON 输入（支持 JSON5：可留尾逗号、省略引号）
                  </div>
                  <AceEditor
                    height="320px"
                    mode="json5"
                    onChange={setJsonText}
                    setOptions={aceOptions}
                    theme="textmate"
                    value={jsonText}
                    width="100%"
                  />
                </div>

                <div className="min-w-0">
                  <div className="mb-1 text-xs text-muted-foreground">
                    表格预览
                    {parsed.rows.length > PREVIEW_LIMIT ? `（仅显示前 ${PREVIEW_LIMIT} 行，下载含全部）` : ""}
                  </div>
                  <DataPreviewTable columns={parsed.columns} rows={previewRows} maxHeight={320} />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="to-json" className="flex flex-col gap-3 pt-3">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={excelFileRef}
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  className="hidden"
                  onChange={handleExcelFile}
                />
                <Button variant="outline" onClick={() => excelFileRef.current?.click()}>
                  上传 Excel / CSV
                </Button>

                {workbook && workbook.SheetNames.length > 1 ? (
                  <Select
                    items={workbook.SheetNames.map((name) => ({ label: name, value: name }))}
                    value={sheetName}
                    onValueChange={(value) => setSheetName(value ?? "")}
                  >
                    <SelectTrigger className="w-40" aria-label="选择工作表">
                      <SelectValue placeholder="工作表" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {workbook.SheetNames.map((name) => (
                          <SelectItem key={name} value={name}>
                            {name}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                ) : null}

                <Button
                  disabled={excelRows.length === 0}
                  onClick={() => {
                    downloadJson(excelRows);
                  }}
                >
                  下载 JSON
                </Button>

                <span className="text-sm text-muted-foreground">
                  {workbook ? `${sheetName} · ${excelRows.length} 行` : "尚未选择文件"}
                </span>
              </div>

              {fileError !== null ? <ErrorBox title="文件解析失败" description={fileError} /> : null}

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="min-w-0">
                  <div className="mb-1 text-xs text-muted-foreground">
                    表格预览
                    {excelRows.length > PREVIEW_LIMIT ? `（仅显示前 ${PREVIEW_LIMIT} 行）` : ""}
                  </div>
                  <DataPreviewTable columns={excelColumns} rows={excelRows.slice(0, PREVIEW_LIMIT)} maxHeight={320} />
                </div>

                <div className="min-w-0">
                  <div className="mb-1 text-xs text-muted-foreground">JSON 结果</div>
                  <AceEditor
                    height="320px"
                    mode="json"
                    readOnly
                    setOptions={aceOptions}
                    theme="textmate"
                    value={jsonResult}
                    width="100%"
                  />
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </PageContainer>
  );
};
