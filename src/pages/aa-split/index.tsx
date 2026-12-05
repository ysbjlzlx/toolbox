import {
  closestCenter,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import type { DragEndEvent, DragStartEvent } from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import copy from "copy-to-clipboard";
import type { ChangeEvent, FC } from "react";
import { useEffect, useMemo, useRef, useState } from "react";

import PageContainer from "@/components/PageContainer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import useAaSplitStore from "@/stores/AaSplitStore";
import { downloadResultImage } from "@/utils/aa-split-image.ts";
import type { AaExpense } from "@/utils/aa-split.ts";
import type { AaMember } from "@/utils/aa-split.ts";
import { computeResult, formatMoney, toCents } from "@/utils/aa-split.ts";

/** 拖影里显示的那张卡片，整行浮起来比只写名字更容易认 */
const DragCard: FC<{ expense: AaExpense; payerName: string }> = ({ expense, payerName }) => {
  return (
    <div className="inline-flex w-fit scale-[1.03] -rotate-1 cursor-grabbing items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground shadow-xl">
      <span className="grid grid-cols-2 gap-[3px]">
        {Array.from({ length: 6 }, (_, index) => {
          return <span key={index} className="size-[3px] rounded-full bg-muted-foreground/60" />;
        })}
      </span>
      <span className="max-w-40 truncate font-medium">{expense.title.trim() || "未命名支出"}</span>
      <span className="shrink-0 text-muted-foreground tabular-nums">{formatMoney(toCents(expense.amount))} 元</span>
      <span className="shrink-0 text-muted-foreground">· {payerName}</span>
    </div>
  );
};

/** 支出行：项目 + 金额 + 垫付人，付款人从成员里选；整行可以按住把手拖动排序 */
const ExpenseRow: FC<{
  expense: AaExpense;
  members: AaMember[];
  onUpdate: (id: string, patch: Partial<Omit<AaExpense, "id">>) => void;
  onRemove: (id: string) => void;
  onEditParticipants: (id: string) => void;
}> = ({ expense, members, onUpdate, onRemove, onEditParticipants }) => {
  const sharedCount = expense.participantIds.length;
  const isEveryone = sharedCount === 0 || sharedCount === members.length;
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
    id: expense.id,
  });

  return (
    <div
      ref={setNodeRef}
      data-expense-id={expense.id}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`relative flex items-center gap-1.5 rounded-lg px-1 py-0.5 md:gap-2 ${isDragging ? "opacity-40" : ""}`}
    >
      <div
        ref={setActivatorNodeRef}
        {...attributes}
        {...listeners}
        title="按住拖动排序"
        className="flex w-4 shrink-0 cursor-grab touch-none items-center justify-center self-stretch active:cursor-grabbing"
      >
        <span className="grid grid-cols-2 gap-[3px]">
          {Array.from({ length: 6 }, (_, index) => {
            return <span key={index} className="size-[3px] rounded-full bg-muted-foreground/60" />;
          })}
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 md:flex-row md:items-center md:gap-2">
        <Input
          aria-label="支出项目"
          placeholder="项目，如 油费 / 午饭"
          value={expense.title}
          onChange={(event) => onUpdate(expense.id, { title: event.target.value })}
          className="min-w-0 flex-1"
        />
        <div className="flex items-center gap-1.5 md:gap-2">
          <InputGroup className="h-7 min-w-0 flex-1 md:w-24 md:flex-none">
            <InputGroupInput
              aria-label="支出金额"
              type="number"
              min="0"
              step="0.01"
              placeholder="金额"
              value={expense.amount}
              onChange={(event) => onUpdate(expense.id, { amount: event.target.value })}
              className="[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />
            <InputGroupAddon align="inline-end" className="pr-1.5">
              元
            </InputGroupAddon>
          </InputGroup>
          <Select
            items={members.map((member) => {
              return { label: member.name || "未命名", value: member.id };
            })}
            value={expense.payerId}
            onValueChange={(value) => onUpdate(expense.id, { payerId: value ?? "" })}
          >
            <SelectTrigger className="min-w-0 flex-1 md:w-24 md:flex-none" aria-label="垫付人">
              <SelectValue placeholder="谁付的" />
            </SelectTrigger>
            <SelectContent className="min-w-32">
              {members.map((member) => {
                return (
                  <SelectItem key={member.id} value={member.id}>
                    {member.name || "未命名"}
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="sm"
            aria-label="选择分摊人"
            className="shrink-0 justify-center px-2 text-[0.625rem]"
            onClick={() => onEditParticipants(expense.id)}
          >
            {isEveryone ? "全员" : `${sharedCount} 人`}
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="删除该支出"
            className="shrink-0 text-muted-foreground"
            onClick={() => onRemove(expense.id)}
          >
            <Icon name="Trash2" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export const Component: FC = () => {
  const members = useAaSplitStore((state) => state.members);
  const expenses = useAaSplitStore((state) => state.expenses);
  const addMember = useAaSplitStore((state) => state.addMember);
  const renameMember = useAaSplitStore((state) => state.renameMember);
  const removeMember = useAaSplitStore((state) => state.removeMember);
  const addExpense = useAaSplitStore((state) => state.addExpense);
  const updateExpense = useAaSplitStore((state) => state.updateExpense);
  const removeExpense = useAaSplitStore((state) => state.removeExpense);
  const moveExpense = useAaSplitStore((state) => state.moveExpense);
  const reset = useAaSplitStore((state) => state.reset);
  const trips = useAaSplitStore((state) => state.trips);
  const currentTripId = useAaSplitStore((state) => state.currentTripId);
  const tripDate = useAaSplitStore((state) => state.date);
  const setDate = useAaSplitStore((state) => state.setDate);
  const openTrip = useAaSplitStore((state) => state.openTrip);
  const newTrip = useAaSplitStore((state) => state.newTrip);
  const saveTripAs = useAaSplitStore((state) => state.saveTripAs);
  const renameTrip = useAaSplitStore((state) => state.renameTrip);
  const deleteTrip = useAaSplitStore((state) => state.deleteTrip);
  const importTrips = useAaSplitStore((state) => state.importTrips);
  const exportTrips = useAaSplitStore((state) => state.exportTrips);

  const [memberName, setMemberName] = useState("");
  const [copied, setCopied] = useState(false);
  const [exported, setExported] = useState(false);
  const [participantsForId, setParticipantsForId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [tripDialog, setTripDialog] = useState<"save" | "rename" | "delete" | null>(null);
  const [tripName, setTripName] = useState("");
  const [tripHint, setTripHint] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  // 拖动回调里要读最新的顺序，放在 ref 里避免闭包拿到旧数组
  const expensesRef = useRef(expenses);
  useEffect(() => {
    expensesRef.current = expenses;
  }, [expenses]);

  // 手指/鼠标移动 6px 才算拖动，免得点把手时误触；键盘也能用空格拾起、方向键挪
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveId(null);
    const { active, over } = event;
    if (!over || active.id === over.id) {
      return;
    }
    const list = expensesRef.current;
    const from = list.findIndex((item) => item.id === active.id);
    const to = list.findIndex((item) => item.id === over.id);
    if (from < 0 || to < 0) {
      return;
    }
    moveExpense(from, to);
  };

  const result = useMemo(() => {
    return computeResult(members, expenses);
  }, [members, expenses]);

  const hasSettlement = result.total > 0 && members.length > 0;
  const currentTrip = trips.find((trip) => trip.id === currentTripId) ?? null;
  const activeExpense = expenses.find((expense) => expense.id === activeId) ?? null;
  const participantsTarget = expenses.find((expense) => expense.id === participantsForId) ?? null;
  const targetShared = participantsTarget
    ? participantsTarget.participantIds.length > 0
      ? participantsTarget.participantIds
      : members.map((member) => member.id)
    : [];

  const toggleParticipant = (memberId: string) => {
    if (!participantsTarget) {
      return;
    }
    const next = targetShared.includes(memberId)
      ? targetShared.filter((id) => id !== memberId)
      : [...targetShared, memberId];
    // 全员参与时存空数组，之后再加人也能自动纳入这笔
    updateExpense(participantsTarget.id, {
      participantIds: next.length === members.length ? [] : next,
    });
  };

  const handleAddMember = () => {
    const name = memberName.trim();
    if (!name) {
      return;
    }
    addMember(name);
    setMemberName("");
  };

  const handleExport = () => {
    downloadResultImage(result, members, expenses, tripDate, `AA分摊-${getFileLabel()}`);
    setExported(true);
    window.setTimeout(() => setExported(false), 1500);
  };

  const handleCopy = () => {
    const lines = [
      `总花费 ${formatMoney(result.total)} 元，${members.length} 人，人均 ${formatMoney(result.perPerson)} 元`,
      "",
      ...result.balances.map((item) => {
        const tag =
          item.balance > 0
            ? `应收 ${formatMoney(item.balance)}`
            : item.balance < 0
              ? `应付 ${formatMoney(-item.balance)}`
              : "已平";
        return `${item.name || "未命名"}：垫付 ${formatMoney(item.paid)}，应摊 ${formatMoney(item.share)}，${tag}`;
      }),
    ];

    if (result.transfers.length > 0) {
      lines.push("", "转账方案：");
      result.transfers.forEach((item) => {
        lines.push(`${item.fromName} → ${item.toName} ${formatMoney(item.amount)} 元`);
      });
    }

    copy(lines.join("\n"));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  const flashTripHint = (text: string) => {
    setTripHint(text);
    window.setTimeout(() => setTripHint(""), 2600);
  };

  /** 导出文件名跟着行程走：有当前行程就用「行程名-日期」，草稿只有日期 */
  const getFileLabel = () => {
    const label = currentTrip ? `${currentTrip.name}-${currentTrip.date}` : tripDate;
    return label.replace(/[\\/:*?"<>|]/g, "_");
  };

  const openTripDialog = (mode: "save" | "rename" | "delete") => {
    setTripName(mode === "rename" ? (currentTrip?.name ?? "") : "");
    setTripDialog(mode);
  };

  const handleTripDialogConfirm = () => {
    const name = tripName.trim();
    if (tripDialog === "save") {
      if (!name) {
        return;
      }
      saveTripAs(name);
      flashTripHint(`已保存为「${name}」`);
    } else if (tripDialog === "rename") {
      if (!name || !currentTrip) {
        return;
      }
      renameTrip(currentTrip.id, name);
    } else if (tripDialog === "delete" && currentTrip) {
      const deleted = currentTrip.name;
      deleteTrip(currentTrip.id);
      flashTripHint(`已删除「${deleted}」`);
    }
    setTripDialog(null);
  };

  const handleExportTrips = () => {
    if (trips.length === 0) {
      flashTripHint("还没有保存的行程");
      return;
    }
    const blob = new Blob([exportTrips()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `AA分摊-${getFileLabel()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    flashTripHint(`已导出 ${trips.length} 条行程`);
  };

  const handleImportFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // 清空 value，选了同一个文件也能再次触发
    event.target.value = "";
    if (!file) {
      return;
    }
    try {
      const count = importTrips(JSON.parse(await file.text()));
      flashTripHint(count > 0 ? `已导入 ${count} 条行程` : "文件里没有可用的行程数据");
    } catch {
      flashTripHint("文件解析失败，请确认是导出的 JSON");
    }
  };

  return (
    <PageContainer>
      <Card>
        <CardContent className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <p className="text-sm font-medium">行程</p>
              <p className="text-xs text-muted-foreground">每趟出行存一条，切换后成员和支出整体换掉；改动会自动保存</p>
            </div>
            <div className="flex items-center gap-1.5">
              <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
                <Icon name="Upload" />
                导入
              </Button>
              <Button variant="outline" size="sm" onClick={handleExportTrips}>
                <Icon name="Download" />
                导出
              </Button>
              <Button size="sm" onClick={newTrip}>
                <Icon name="Plus" />
                新建行程
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <div className="w-full min-w-0 md:w-auto md:flex-1">
              <Select
                items={trips.map((trip) => {
                  return { label: `${trip.name} · ${trip.date}`, value: trip.id };
                })}
                value={currentTripId}
                onValueChange={(value: string | null) => {
                  if (value) {
                    openTrip(value);
                  }
                }}
              >
                <SelectTrigger className="h-7 w-full min-w-0" aria-label="选择行程">
                  <SelectValue placeholder="未保存的草稿" />
                </SelectTrigger>
                <SelectContent className="min-w-40">
                  {trips.map((trip) => {
                    return (
                      <SelectItem key={trip.id} value={trip.id}>
                        {trip.name} · {trip.date}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>
            <Input
              type="date"
              aria-label="行程日期"
              value={tripDate}
              onChange={(event) => setDate(event.target.value)}
              className="h-7 w-34 shrink-0 px-1.5 text-xs"
            />
            <Button variant="outline" size="sm" className="shrink-0" onClick={() => openTripDialog("save")}>
              另存为
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="shrink-0"
              disabled={!currentTrip}
              onClick={() => openTripDialog("rename")}
            >
              <Icon name="FilePen" />
              重命名
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="shrink-0"
              disabled={!currentTrip}
              onClick={() => openTripDialog("delete")}
            >
              <Icon name="Trash2" />
              删除
            </Button>
          </div>

          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={handleImportFile}
          />

          <p className="text-[0.625rem] text-muted-foreground">
            {currentTrip
              ? `当前：${currentTrip.name} · ${currentTrip.date} · 已保存 ${trips.length} 条行程`
              : `当前是未保存的草稿（${tripDate}），点「另存为」存成一条行程`}
            {tripHint ? ` · ${tripHint}` : ""}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <p className="text-sm font-medium">同行成员</p>
              <p className="text-xs text-muted-foreground">所有费用按人头均摊，垫了多少最后统一结算</p>
            </div>
            <Button variant="outline" onClick={reset}>
              清空重来
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Input
              aria-label="成员姓名"
              placeholder="输入姓名后回车添加"
              value={memberName}
              onChange={(event) => setMemberName(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  handleAddMember();
                }
              }}
              className="min-w-0 flex-1"
            />
            <Button variant="outline" onClick={handleAddMember} className="shrink-0">
              <Icon name="Plus" />
              添加
            </Button>
          </div>

          {members.length === 0 ? (
            <p className="text-xs text-muted-foreground">还没有成员，先加一个人才能算账</p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {members.map((member) => {
                return (
                  <div
                    key={member.id}
                    className="flex items-center gap-1 rounded-lg border border-border py-0.5 pr-0.5 pl-2"
                  >
                    <input
                      aria-label={`成员姓名 ${member.name}`}
                      value={member.name}
                      onChange={(event) => renameMember(member.id, event.target.value)}
                      className="w-24 bg-transparent text-xs text-foreground outline-none"
                    />
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      aria-label={`删除成员 ${member.name}`}
                      className="text-muted-foreground"
                      onClick={() => removeMember(member.id)}
                    >
                      <Icon name="X" />
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <p className="text-sm font-medium">支出明细</p>
              <p className="text-xs text-muted-foreground">
                谁掏的钱就挂在谁名下，一笔一行；按住行首的小圆点可以拖动排序
              </p>
            </div>
            <Button onClick={addExpense}>
              <Icon name="Plus" />
              添加支出
            </Button>
          </div>

          {expenses.length === 0 ? <p className="text-xs text-muted-foreground">还没有支出，点右上角添加一笔</p> : null}

          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            modifiers={[restrictToVerticalAxis]}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDragCancel={() => setActiveId(null)}
          >
            <SortableContext items={expenses.map((expense) => expense.id)} strategy={verticalListSortingStrategy}>
              <div ref={listRef} className="flex flex-col gap-2">
                {expenses.map((expense) => {
                  return (
                    <ExpenseRow
                      key={expense.id}
                      expense={expense}
                      members={members}
                      onUpdate={updateExpense}
                      onRemove={removeExpense}
                      onEditParticipants={setParticipantsForId}
                    />
                  );
                })}
              </div>
            </SortableContext>
            <DragOverlay dropAnimation={null}>
              {activeExpense ? (
                <DragCard
                  expense={activeExpense}
                  payerName={members.find((member) => member.id === activeExpense.payerId)?.name || "未选付款人"}
                />
              ) : null}
            </DragOverlay>
          </DndContext>
        </CardContent>
      </Card>

      <Dialog
        open={participantsForId !== null}
        onOpenChange={(open) => {
          if (!open) {
            setParticipantsForId(null);
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>谁参与这笔分摊</DialogTitle>
            <DialogDescription>
              {participantsTarget?.title.trim() || "这笔支出"} ·{" "}
              {participantsTarget ? formatMoney(toCents(participantsTarget.amount)) : "0.00"} 元
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-1">
            {members.map((member) => {
              const checked = targetShared.includes(member.id);
              return (
                <label
                  key={member.id}
                  className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-xs hover:bg-muted/60"
                >
                  <Checkbox checked={checked} onCheckedChange={() => toggleParticipant(member.id)} />
                  <span className="min-w-0 flex-1 truncate">{member.name || "未命名"}</span>
                </label>
              );
            })}
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                if (participantsTarget) {
                  updateExpense(participantsTarget.id, { participantIds: [] });
                }
              }}
            >
              设为全员
            </Button>
            <Button type="button" onClick={() => setParticipantsForId(null)}>
              完成
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={tripDialog !== null}
        onOpenChange={(open) => {
          if (!open) {
            setTripDialog(null);
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {tripDialog === "rename" ? "重命名行程" : tripDialog === "delete" ? "删除这条行程" : "另存为一条新行程"}
            </DialogTitle>
            <DialogDescription>
              {tripDialog === "delete"
                ? `「${currentTrip?.name ?? ""}」的成员和支出会一起删掉，删除后不能恢复。`
                : "起个名字方便以后切回来，比如「两河口 12/5」。"}
            </DialogDescription>
          </DialogHeader>
          {tripDialog === "delete" ? null : (
            <Input
              aria-label="行程名称"
              placeholder="行程名称"
              value={tripName}
              onChange={(event) => setTripName(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  handleTripDialogConfirm();
                }
              }}
            />
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setTripDialog(null)}>
              取消
            </Button>
            <Button
              variant={tripDialog === "delete" ? "destructive" : "default"}
              disabled={tripDialog !== "delete" && !tripName.trim()}
              onClick={handleTripDialogConfirm}
            >
              {tripDialog === "delete" ? "删除" : "保存"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Card>
        <CardContent className="flex flex-col gap-4">
          {!hasSettlement ? (
            <p className="py-6 text-center text-xs text-muted-foreground">
              填好成员和支出金额后，这里会给出每人的应收应付和转账方案
            </p>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">结算</p>
                <div className="flex items-center gap-1.5">
                  <Button variant="outline" size="sm" onClick={handleExport}>
                    <Icon name="Download" />
                    {exported ? "已导出" : "导出图片"}
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCopy}>
                    <Icon name="Copy" />
                    {copied ? "已复制" : "复制结果"}
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 rounded-lg bg-muted/50 px-3 py-2">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[0.625rem] text-muted-foreground">总花费</span>
                  <span className="text-xs font-medium tabular-nums">{formatMoney(result.total)} 元</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[0.625rem] text-muted-foreground">人数</span>
                  <span className="text-xs font-medium tabular-nums">{members.length} 人</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[0.625rem] text-muted-foreground">人均</span>
                  <span className="text-xs font-medium tabular-nums">{formatMoney(result.perPerson)} 元</span>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                {result.balances.map((item) => {
                  const isCreditor = item.balance > 0;
                  const isDebtor = item.balance < 0;
                  return (
                    <div
                      key={item.id}
                      className={`flex items-center justify-between gap-3 rounded-md px-2.5 py-1.5 text-xs ${
                        isCreditor ? "bg-primary/8 text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      <span className="min-w-0 flex-1 truncate font-medium">{item.name || "未命名"}</span>
                      <span className="shrink-0 text-[0.625rem] text-muted-foreground tabular-nums">
                        垫付 {formatMoney(item.paid)} · 应摊 {formatMoney(item.share)}
                      </span>
                      <span
                        className={`w-24 shrink-0 text-right tabular-nums ${
                          isCreditor ? "text-foreground" : isDebtor ? "text-destructive" : ""
                        }`}
                      >
                        {isCreditor ? `应收 ${formatMoney(item.balance)}` : ""}
                        {isDebtor ? `应付 ${formatMoney(-item.balance)}` : ""}
                        {!isCreditor && !isDebtor ? "已平" : ""}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-col gap-1.5">
                <p className="text-xs font-medium">转账方案</p>
                {result.transfers.length === 0 ? (
                  <p className="text-[0.625rem] text-muted-foreground">所有人刚好付清，不用转账</p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {result.transfers.map((item) => {
                      return (
                        <span
                          key={`${item.fromId}-${item.toId}`}
                          className="rounded-md border border-border px-2 py-1 text-[0.625rem] tabular-nums"
                        >
                          {item.fromName || "未命名"} → {item.toName || "未命名"}{" "}
                          <span className="font-medium text-foreground">{formatMoney(item.amount)} 元</span>
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </PageContainer>
  );
};
