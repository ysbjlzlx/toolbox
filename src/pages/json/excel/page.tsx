import { Alert, Button, Card, Select, Table, Tabs, Upload } from "antd";
import FileSaver from "file-saver";
import JSON5 from "json5";
import { useCallback, useMemo, useState } from "react";
import type { IAceOptions } from "react-ace";
import AceEditor from "react-ace";
import * as XLSX from "xlsx";

import "ace-builds/src-noconflict/ext-searchbox";
import "ace-builds/src-noconflict/mode-json";
import "ace-builds/src-noconflict/mode-json5";
import "ace-builds/src-noconflict/theme-textmate";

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

    const rows = input.map((item, index) => {
      const row: Record<string, unknown> = { __key: index };

      for (const column of columns) {
        row[column] = toCellValue((item as Record<string, unknown>)[column]);
      }

      return row;
    });

    return { columns, rows, error: null };
  }

  const rows = input.map((item, index) => ({ __key: index, value: toCellValue(item) }));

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

export const Component = () => {
  const [activeKey, setActiveKey] = useState<string>("to-excel");

  // JSON → Excel
  const [jsonText, setJsonText] = useState<string>(SAMPLE_JSON);
  const parsed = useMemo(() => parseJson(jsonText), [jsonText]);

  // Excel → JSON
  const [workbook, setWorkbook] = useState<XLSX.WorkBook | null>(null);
  const [sheetName, setSheetName] = useState<string>("");
  const [fileError, setFileError] = useState<string | null>(null);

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

  const handleUpload = useCallback((file: File) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const data = new Uint8Array(event.target?.result as ArrayBuffer);
        const nextWorkbook = XLSX.read(data, { type: "array" });

        setWorkbook(nextWorkbook);
        setSheetName(nextWorkbook.SheetNames[0] ?? "");
        setFileError(null);
      } catch (error) {
        setWorkbook(null);
        setSheetName("");
        setFileError(error instanceof Error ? error.message : "无法解析该文件");
      }
    };

    reader.onerror = () => {
      setFileError("文件读取失败");
    };

    reader.readAsArrayBuffer(file);

    return false;
  }, []);

  const previewRows = useMemo(() => parsed.rows.slice(0, PREVIEW_LIMIT), [parsed.rows]);

  const jsonColumnDefs = useMemo(
    () =>
      parsed.columns.map((column) => ({
        title: column,
        dataIndex: column,
        key: column,
        width: 180,
        ellipsis: true,
      })),
    [parsed.columns],
  );

  const excelColumnDefs = useMemo(() => {
    const first = excelRows[0];

    if (!first) {
      return [];
    }

    return Object.keys(first).map((column) => ({
      title: column,
      dataIndex: column,
      key: column,
      width: 180,
      ellipsis: true,
    }));
  }, [excelRows]);

  const jsonResult = useMemo(() => (excelRows.length > 0 ? JSON.stringify(excelRows, null, 2) : ""), [excelRows]);

  const toExcelTab = (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Upload
          accept=".json,.txt"
          beforeUpload={(file) => {
            const reader = new FileReader();

            reader.onload = (event) => {
              setJsonText(String(event.target?.result ?? ""));
            };

            reader.readAsText(file, "utf-8");

            return false;
          }}
          showUploadList={false}
        >
          <Button>上传 JSON 文件</Button>
        </Upload>
        <Button
          disabled={parsed.rows.length === 0}
          onClick={() => {
            downloadExcel(parsed.rows, parsed.columns);
          }}
          type="primary"
        >
          下载 Excel
        </Button>
        <span className="text-sm text-slate-500">
          {parsed.rows.length} 行 · {parsed.columns.length} 列
        </span>
      </div>

      {parsed.error !== null ? (
        <Alert description={parsed.error} message="JSON 解析失败" showIcon type="error" />
      ) : null}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="min-w-0">
          <div className="mb-1 text-xs text-slate-500">JSON 输入（支持 JSON5：可留尾逗号、省略引号）</div>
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
          <div className="mb-1 text-xs text-slate-500">
            表格预览
            {parsed.rows.length > PREVIEW_LIMIT ? `（仅显示前 ${PREVIEW_LIMIT} 行，下载含全部）` : ""}
          </div>
          <Table
            columns={jsonColumnDefs}
            dataSource={previewRows}
            pagination={false}
            rowKey="__key"
            scroll={{ x: "max-content", y: 284 }}
            size="small"
          />
        </div>
      </div>
    </div>
  );

  const toJsonTab = (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Upload accept=".xlsx,.xls,.csv" beforeUpload={handleUpload} showUploadList={false}>
          <Button>上传 Excel / CSV</Button>
        </Upload>

        {workbook && workbook.SheetNames.length > 1 ? (
          <Select
            className="min-w-40"
            onChange={setSheetName}
            options={workbook.SheetNames.map((name) => ({ value: name, label: name }))}
            value={sheetName}
          />
        ) : null}

        <Button
          disabled={excelRows.length === 0}
          onClick={() => {
            downloadJson(excelRows);
          }}
          type="primary"
        >
          下载 JSON
        </Button>

        <span className="text-sm text-slate-500">
          {workbook ? `${sheetName} · ${excelRows.length} 行` : "尚未选择文件"}
        </span>
      </div>

      {fileError !== null ? <Alert description={fileError} message="文件解析失败" showIcon type="error" /> : null}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="min-w-0">
          <div className="mb-1 text-xs text-slate-500">
            表格预览
            {excelRows.length > PREVIEW_LIMIT ? `（仅显示前 ${PREVIEW_LIMIT} 行）` : ""}
          </div>
          <Table
            columns={excelColumnDefs}
            dataSource={excelRows.slice(0, PREVIEW_LIMIT)}
            pagination={false}
            rowKey={(_record, index) => String(index)}
            scroll={{ x: "max-content", y: 284 }}
            size="small"
          />
        </div>

        <div className="min-w-0">
          <div className="mb-1 text-xs text-slate-500">JSON 结果</div>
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
    </div>
  );

  return (
    <div className="mx-auto max-w-screen-xl px-4 pt-4">
      <Card>
        <Tabs
          activeKey={activeKey}
          items={[
            { key: "to-excel", label: "JSON → Excel", children: toExcelTab },
            { key: "to-json", label: "Excel → JSON", children: toJsonTab },
          ]}
          onChange={setActiveKey}
        />
      </Card>
    </div>
  );
};
