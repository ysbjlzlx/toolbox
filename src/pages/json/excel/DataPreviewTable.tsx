import type { ColumnDef } from "@tanstack/react-table";
import { tableFeatures, useTable } from "@tanstack/react-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@workspace/ui/components/table";
import { useMemo } from "react";

type Row = Record<string, unknown>;

/** 只需核心行模型，模块级常量保证引用稳定 */
const features = tableFeatures({});

interface Props {
  columns: string[];
  rows: Row[];
  /** 可视区域最大高度，超出后纵向滚动 */
  maxHeight?: number;
}

const DataPreviewTable = ({ columns, rows, maxHeight = 284 }: Props) => {
  const columnDefs = useMemo<ColumnDef<typeof features, Row>[]>(
    () =>
      columns.map((column) => ({
        id: column,
        accessorFn: (row: Row) => row[column] ?? "",
        header: column,
      })),
    [columns],
  );

  const table = useTable({ features, columns: columnDefs, data: rows });

  if (columns.length === 0) {
    return (
      <div className="flex h-[284px] items-center justify-center rounded-md border border-dashed text-sm text-muted-foreground">
        暂无数据
      </div>
    );
  }

  const tableRows = table.getRowModel().rows;

  return (
    <div className="overflow-auto rounded-md border" style={{ maxHeight }}>
      <Table>
        <TableHeader className="sticky top-0 z-10 bg-muted">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id} className="min-w-[140px] text-xs font-medium whitespace-nowrap">
                  {header.isPlaceholder ? null : <table.FlexRender header={header} />}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {tableRows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center text-sm text-muted-foreground">
                暂无数据
              </TableCell>
            </TableRow>
          ) : (
            tableRows.map((row) => (
              <TableRow key={row.id}>
                {row.getAllCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className="max-w-[280px] truncate text-xs"
                    title={String(cell.getValue() ?? "")}
                  >
                    <table.FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default DataPreviewTable;
