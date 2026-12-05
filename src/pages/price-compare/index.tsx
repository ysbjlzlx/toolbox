import copy from "copy-to-clipboard";
import type { FC } from "react";
import { useEffect, useMemo, useRef, useState } from "react";

import PageContainer from "@/components/PageContainer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Icon } from "@/components/ui/Icon";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import usePriceCompareStore from "@/stores/PriceCompareStore";
import type { NormalizedPrice, PriceDimension, PriceItem, PriceUnit } from "@/utils/price-compare.ts";
import {
  DIMENSION_META,
  formatUnitPrice,
  groupByDimension,
  normalizeItem,
  summarizeGroups,
  UNIT_GROUPS,
  UNIT_META,
  UNIT_OPTIONS,
} from "@/utils/price-compare.ts";

/** 总价保留两位小数，去掉多余的 0 */
const formatTotalPrice = (value: number) => {
  return Number(value.toFixed(2)).toString();
};

/** 历史记录的保存时间，只到分钟就够用 */
const formatTime = (timestamp: number) => {
  return new Date(timestamp).toLocaleString("zh-CN", {
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    month: "2-digit",
  });
};

/** 输入行：实付总价 + 到手总量，单价由这两项实时算出 */
const ItemRow: FC<{
  item: PriceItem;
  onUpdate: (id: string, patch: Partial<Omit<PriceItem, "id">>) => void;
  onRemove: (id: string) => void;
  onDuplicate: (id: string) => void;
}> = ({ item, onUpdate, onRemove, onDuplicate }) => {
  const normalized = normalizeItem(item);
  const unitLabel = DIMENSION_META[UNIT_META[item.unit].dimension];
  const hasContent = Boolean(item.name || item.price || item.quantity);

  return (
    <div className="flex flex-col gap-2 rounded-lg border border-border p-2.5 md:flex-row md:items-center md:gap-3">
      {/* 左侧：规格，商品名 + 到手总量 + 单位 */}
      <div className="flex min-w-0 flex-1 items-center gap-1.5 md:gap-2">
        <Input
          aria-label="商品名称"
          placeholder="商品名，如 A / 750g 装"
          value={item.name}
          onChange={(event) => onUpdate(item.id, { name: event.target.value })}
          className="min-w-0 flex-1"
        />
        <Input
          aria-label="到手总量"
          type="text"
          inputMode="decimal"
          placeholder="数量"
          title="可以写 250×24 这样的乘法"
          value={item.quantity}
          onChange={(event) => onUpdate(item.id, { quantity: event.target.value })}
          className="w-20 shrink-0"
        />
        <Select
          items={UNIT_OPTIONS}
          value={item.unit}
          onValueChange={(value) => onUpdate(item.id, { unit: (value ?? "g") as PriceUnit })}
        >
          <SelectTrigger className="w-18 shrink-0" aria-label="单位">
            <SelectValue placeholder="单位" />
          </SelectTrigger>
          <SelectContent className="min-w-32">
            {UNIT_GROUPS.map((group) => {
              return (
                <SelectGroup key={group.label}>
                  <SelectLabel>{group.label}</SelectLabel>
                  {group.options.map((option) => {
                    return (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    );
                  })}
                </SelectGroup>
              );
            })}
          </SelectContent>
        </Select>
      </div>

      {/* 右侧：价格，实付总价 + 折算单价 + 行操作 */}
      <div className="flex flex-wrap items-center gap-1.5 md:flex-nowrap md:gap-2">
        <InputGroup className="h-7 w-20 shrink-0 md:w-24">
          <InputGroupInput
            aria-label="实付总价"
            type="number"
            min="0"
            step="0.01"
            placeholder="总价"
            value={item.price}
            onChange={(event) => onUpdate(item.id, { price: event.target.value })}
            className="[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          <InputGroupAddon align="inline-end" className="pr-1.5">
            元
          </InputGroupAddon>
        </InputGroup>
        <span className="hidden w-28 shrink-0 text-right text-xs text-muted-foreground tabular-nums md:block">
          {normalized ? `${formatUnitPrice(normalized.unitPrice)} 元/${unitLabel.unitLabel}` : "—"}
        </span>
        <div className="ml-auto flex shrink-0 items-center gap-1 md:ml-0">
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="复制该商品"
            title="复制这行，新增一个同规格的商品"
            className="text-muted-foreground"
            onClick={() => onDuplicate(item.id)}
          >
            <Icon name="Copy" />
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="清空该行"
            className={`text-muted-foreground ${hasContent ? "" : "invisible"}`}
            onClick={() => onUpdate(item.id, { name: "", price: "", quantity: "" })}
          >
            <Icon name="X" />
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="删除该商品"
            className="text-muted-foreground"
            onClick={() => onRemove(item.id)}
          >
            <Icon name="Trash2" />
          </Button>
        </div>
      </div>
    </div>
  );
};

/** 结果区：同一维度内按单位价升序，标出最划算的一项 */
const DimensionResult: FC<{ dimension: PriceDimension; rows: NormalizedPrice[] }> = ({ dimension, rows }) => {
  const meta = DIMENSION_META[dimension];
  const best = rows[0];
  /** 与最优价的差距小于 1% 视为并列，避免把微小价差说得太绝对 */
  const tiedCount = rows.filter((row) => (row.unitPrice / best.unitPrice - 1) * 100 < 1).length;
  const bestLabel = tiedCount > 1 ? "并列最优" : "最划算";

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between">
        <p className="text-xs font-medium text-foreground">{meta.label}</p>
        <p className="text-[0.625rem] text-muted-foreground">元 / {meta.unitLabel}</p>
      </div>
      <div className="flex flex-col gap-1">
        {rows.map((row, index) => {
          const diff = best.unitPrice > 0 ? (row.unitPrice / best.unitPrice - 1) * 100 : 0;
          const isBest = index === 0;
          const isTie = diff < 1;

          return (
            <div
              key={row.id}
              className={`flex items-center justify-between gap-3 rounded-md px-2.5 py-1.5 text-xs ${
                isBest ? "bg-primary/8 text-foreground" : "text-muted-foreground"
              }`}
            >
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="flex min-w-0 items-center gap-2">
                  <span className="text-[0.625rem] text-muted-foreground tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate">{row.name || `未命名商品 ${index + 1}`}</span>
                  {isBest ? (
                    <span className="shrink-0 rounded-sm bg-primary px-1.5 py-0.5 text-[0.625rem] text-primary-foreground">
                      {bestLabel}
                    </span>
                  ) : (
                    !isTie && (
                      <span className="shrink-0 text-[0.625rem] text-muted-foreground">贵 {Math.round(diff)}%</span>
                    )
                  )}
                </span>
                <span className="pl-6 text-[0.625rem] text-muted-foreground tabular-nums">
                  {row.spec} · {formatTotalPrice(row.totalPrice)} 元
                </span>
              </span>
              <span className={`w-24 shrink-0 text-right tabular-nums ${isBest ? "text-foreground" : ""}`}>
                {formatUnitPrice(row.unitPrice)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const Component: FC = () => {
  const items = usePriceCompareStore((state) => state.items);
  const addItem = usePriceCompareStore((state) => state.addItem);
  const updateItem = usePriceCompareStore((state) => state.updateItem);
  const removeItem = usePriceCompareStore((state) => state.removeItem);
  const duplicateItem = usePriceCompareStore((state) => state.duplicateItem);
  const reset = usePriceCompareStore((state) => state.reset);
  const history = usePriceCompareStore((state) => state.history);
  const editingId = usePriceCompareStore((state) => state.editingId);
  const editingTitle = usePriceCompareStore((state) => state.editingTitle);
  const save = usePriceCompareStore((state) => state.save);
  const load = usePriceCompareStore((state) => state.load);
  const removeHistory = usePriceCompareStore((state) => state.removeHistory);
  const clearHistory = usePriceCompareStore((state) => state.clearHistory);
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);
  const [title, setTitle] = useState("");
  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (saving) {
      titleInputRef.current?.focus();
    }
  }, [saving]);

  const groups = useMemo(() => {
    return groupByDimension(items);
  }, [items]);

  const historyRows = useMemo(() => {
    return history.map((entry) => {
      return { entry, summary: summarizeGroups(groupByDimension(entry.items)) };
    });
  }, [history]);

  const handleCopy = () => {
    const text = groups
      .map((group) => {
        const meta = DIMENSION_META[group.dimension];
        const best = group.rows[0];
        const lines = group.rows.map((row, index) => {
          const diff = (row.unitPrice / best.unitPrice - 1) * 100;
          const tag = index === 0 ? "最划算" : `贵 ${Math.round(diff)}%`;
          return `${index + 1}. ${row.name || "未命名商品"} ${formatUnitPrice(row.unitPrice)} 元/${meta.unitLabel}（${row.spec} · ${formatTotalPrice(row.totalPrice)} 元，${tag}）`;
        });
        return `${meta.label}（元/${meta.unitLabel}）\n${lines.join("\n")}`;
      })
      .join("\n\n");

    copy(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  const handleSave = (asNew = false) => {
    save(title, asNew);
    setTitle("");
    setSaving(false);
  };

  const handleOpenSave = () => {
    setTitle(editingTitle);
    setSaving(true);
  };

  const handleCancelSave = () => {
    setTitle("");
    setSaving(false);
  };

  return (
    <PageContainer>
      <Card>
        <CardContent className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <p className="text-sm font-medium">商品规格</p>
              <p className="text-xs text-muted-foreground">
                填实付总价与到手总量即可，第二件半价、买一送一这类促销都折算进这两个数
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={reset}>
                清空
              </Button>
              <Button variant="outline" onClick={handleOpenSave}>
                {editingId ? "保存修改" : "保存这组"}
              </Button>
              <Button onClick={addItem}>
                <Icon name="Plus" />
                添加商品
              </Button>
            </div>
          </div>

          <Dialog
            open={saving}
            onOpenChange={(open) => {
              if (!open) {
                handleCancelSave();
              }
            }}
          >
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingId ? "保存修改" : "保存这组比价"}</DialogTitle>
                <DialogDescription>
                  {editingId
                    ? `正在编辑「${editingTitle}」，保存会覆盖这条记录；想留一份旧的可以另存为。`
                    : "起个名字，之后可以从下方的比价历史里一键载回。"}
                </DialogDescription>
              </DialogHeader>
              <form
                className="flex flex-col gap-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  handleSave();
                }}
              >
                <Input
                  ref={titleInputRef}
                  aria-label="比价标题"
                  placeholder="例如：香皂 250g / 380g"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  className="w-full text-base sm:text-sm"
                />
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={handleCancelSave}>
                    取消
                  </Button>
                  {editingId && (
                    <Button type="button" variant="outline" onClick={() => handleSave(true)}>
                      另存为
                    </Button>
                  )}
                  <Button type="submit">{editingId ? "覆盖保存" : "保存"}</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>

          <div className="flex flex-col gap-2">
            {items.map((item) => (
              <ItemRow
                key={item.id}
                item={item}
                onUpdate={updateItem}
                onRemove={removeItem}
                onDuplicate={duplicateItem}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex flex-col gap-4">
          {groups.length === 0 ? (
            <p className="py-6 text-center text-xs text-muted-foreground">
              填好上面每行的总价和数量后，这里会按重量、体积、件数分组给出排名
            </p>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">排名结果</p>
                <Button variant="outline" size="sm" onClick={handleCopy}>
                  <Icon name="Copy" />
                  {copied ? "已复制" : "复制结果"}
                </Button>
              </div>
              {groups.map((group) => (
                <DimensionResult key={group.dimension} dimension={group.dimension} rows={group.rows} />
              ))}
              <p className="text-[0.625rem] text-muted-foreground">
                重量、体积、件数三类单位不可混比，因此分组排名；单价的百分比是相对本组最划算的一项
              </p>
            </>
          )}
        </CardContent>
      </Card>

      {historyRows.length > 0 && (
        <Card>
          <CardContent className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">比价历史</p>
              <Button variant="ghost" size="sm" onClick={clearHistory}>
                <Icon name="Trash2" />
                清空历史
              </Button>
            </div>

            <div className="flex flex-col gap-1.5">
              {historyRows.map(({ entry, summary }) => {
                return (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-border px-2.5 py-2"
                  >
                    <div className="flex min-w-0 flex-col gap-0.5">
                      <span className="flex min-w-0 items-baseline gap-2">
                        <span className="truncate text-xs font-medium text-foreground">{entry.title}</span>
                        {entry.id === editingId && (
                          <span className="shrink-0 rounded-sm bg-primary/10 px-1 py-0.5 text-[0.625rem] text-foreground">
                            编辑中
                          </span>
                        )}
                        <span className="shrink-0 text-[0.625rem] text-muted-foreground tabular-nums">
                          {formatTime(entry.createdAt)} · {entry.items.length} 个规格
                        </span>
                      </span>
                      <span className="truncate text-[0.625rem] text-muted-foreground">{summary}</span>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <Button variant="outline" size="sm" onClick={() => load(entry.id)}>
                        载入
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        aria-label="删除该记录"
                        className="text-muted-foreground"
                        onClick={() => removeHistory(entry.id)}
                      >
                        <Icon name="Trash2" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </PageContainer>
  );
};
