import {
  closestCenter,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useDroppable,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import type { DragEndEvent, DragOverEvent, DragStartEvent } from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Button } from "@workspace/ui/components/button";
import { Checkbox } from "@workspace/ui/components/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog";
import { Input } from "@workspace/ui/components/input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@workspace/ui/components/input-group";
import { Popover, PopoverContent, PopoverTrigger } from "@workspace/ui/components/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@workspace/ui/components/select";
import copy from "copy-to-clipboard";
import type { ChangeEvent, FC, ReactNode } from "react";
import { useMemo, useRef, useState } from "react";

import { Icon } from "@/components/Icon";
import { ToolPage, ToolPanel } from "@/components/ToolPage";
import useAaSplitStore from "@/stores/AaSplitStore";
import { downloadResultImage } from "@/utils/aa-split-image.ts";
import type { AaExpense } from "@/utils/aa-split.ts";
import type { AaMember } from "@/utils/aa-split.ts";
import { computeResult, formatDayDate, formatMoney, summarizeCategories, toCents } from "@/utils/aa-split.ts";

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

/** 某一天的容器：没有支出时也要能接住拖过来的那一笔 */
const DayZone: FC<{ dayKey: string; day: number; isEmpty: boolean; children: ReactNode }> = ({
  dayKey,
  day,
  isEmpty,
  children,
}) => {
  const { setNodeRef, isOver } = useDroppable({ id: dayKey });
  return (
    <div ref={setNodeRef} className={`flex flex-col gap-2 rounded-lg transition-colors ${isOver ? "bg-muted/50" : ""}`}>
      {children}
      {isEmpty ? (
        <p className="rounded-lg border border-dashed border-border px-3 py-2 text-xs text-muted-foreground">
          还没有支出，可以点上方「添加」，也可以把别的天拖到这里
        </p>
      ) : null}
      <span className="sr-only">Day {day}</span>
    </div>
  );
};

/** 把支出按天拆成 { "1": [id...] } 的结构，空天也保留 */
const groupByDay = (expenses: AaExpense[], dayCount: number): Record<string, string[]> => {
  const groups: Record<string, string[]> = {};
  for (let day = 1; day <= dayCount; day += 1) {
    groups[String(day)] = [];
  }
  expenses.forEach((expense) => {
    const key = String(expense.day);
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(expense.id);
  });
  return groups;
};

const findDayKey = (groups: Record<string, string[]>, id: string): string | undefined => {
  if (id in groups) {
    return id;
  }
  return Object.keys(groups).find((key) => {
    return groups[key].includes(id);
  });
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
      className={`relative flex items-center gap-2 rounded-lg px-1 py-0.5 md:gap-2 ${isDragging ? "opacity-40" : ""}`}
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
      <div className="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-center md:gap-2">
        <Input
          aria-label="支出项目"
          placeholder="项目，如 油费 / 午饭"
          value={expense.title}
          onChange={(event) => onUpdate(expense.id, { title: event.target.value })}
          className="min-w-0 flex-1"
        />
        <div className="flex items-center gap-2 md:gap-2">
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
            className="shrink-0 justify-center px-2 text-xs"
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
  const setExpenses = useAaSplitStore((state) => state.setExpenses);
  const addDay = useAaSplitStore((state) => state.addDay);
  const removeDay = useAaSplitStore((state) => state.removeDay);
  const dayCount = useAaSplitStore((state) => state.dayCount);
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
  const [moreOpen, setMoreOpen] = useState(false);
  const [tripName, setTripName] = useState("");
  const [tripHint, setTripHint] = useState("");
  const [dayToRemove, setDayToRemove] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // 拖动时用本地分组做跨天移动，松手才写回 store，避免中途反复落盘
  const storeGroups = useMemo(() => {
    return groupByDay(expenses, Math.max(dayCount, 1));
  }, [expenses, dayCount]);
  // null 表示没在拖，直接用 store 的分组
  const [dragGroups, setDragGroups] = useState<Record<string, string[]> | null>(null);
  const groups = dragGroups ?? storeGroups;

  // 手指/鼠标移动 6px 才算拖动，免得点把手时误触；键盘也能用空格拾起、方向键挪
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id));
    setDragGroups(storeGroups);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) {
      return;
    }
    const current = dragGroups ?? storeGroups;
    const activeKey = findDayKey(current, String(active.id));
    const overKey = findDayKey(current, String(over.id));
    if (!activeKey || !overKey || activeKey === overKey) {
      return;
    }
    const from = current[activeKey].filter((id) => id !== active.id);
    const to = [...current[overKey]];
    const overIndex = to.indexOf(String(over.id));
    to.splice(overIndex >= 0 ? overIndex : to.length, 0, String(active.id));
    setDragGroups({ ...current, [activeKey]: from, [overKey]: to });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    const current = dragGroups ?? storeGroups;
    let finalGroups = current;
    // 同一天内松手：按松手位置在组内挪一下（跨天的情况已经由 onDragOver 挪过了）
    const activeKey = findDayKey(current, String(active.id));
    const overKey = over ? findDayKey(current, String(over.id)) : undefined;
    if (over && activeKey && overKey && activeKey === overKey) {
      const list = current[activeKey];
      const from = list.indexOf(String(active.id));
      const to = list.indexOf(String(over.id));
      if (from >= 0 && to >= 0 && from !== to) {
        const nextList = [...list];
        nextList.splice(from, 1);
        nextList.splice(to, 0, String(active.id));
        finalGroups = { ...current, [activeKey]: nextList };
      }
    }

    setActiveId(null);
    setDragGroups(null);

    const byId = new Map(expenses.map((expense) => [expense.id, expense]));
    const next: AaExpense[] = [];
    Object.keys(finalGroups)
      .toSorted((a, b) => Number(a) - Number(b))
      .forEach((key) => {
        finalGroups[key].forEach((id) => {
          const expense = byId.get(id);
          if (expense) {
            next.push({ ...expense, day: Number(key) });
          }
        });
      });
    const changed =
      next.length !== expenses.length ||
      next.some((expense, index) => {
        const before = expenses[index];
        return !before || before.id !== expense.id || before.day !== expense.day;
      });
    if (changed) {
      setExpenses(next);
    }
  };

  const handleDragCancel = () => {
    setActiveId(null);
    setDragGroups(null);
  };

  const result = useMemo(() => {
    return computeResult(members, expenses);
  }, [members, expenses]);

  const categories = useMemo(() => {
    return summarizeCategories(expenses);
  }, [expenses]);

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
    ];

    if (expenses.length > 0) {
      lines.push("", "支出明细：");
      const dayGroups = groupByDay(expenses, Math.max(dayCount, 1));
      Object.keys(dayGroups)
        .toSorted((a, b) => Number(a) - Number(b))
        .forEach((key) => {
          const dayExpenses = dayGroups[key]
            .map((id) => {
              return expenses.find((expense) => expense.id === id);
            })
            .filter((expense): expense is AaExpense => Boolean(expense));
          if (dayExpenses.length === 0) {
            return;
          }
          lines.push(`Day ${key} · ${formatDayDate(tripDate, Number(key))}`);
          dayExpenses.forEach((expense) => {
            const payerName = members.find((member) => member.id === expense.payerId)?.name || "未选付款人";
            const shared =
              expense.participantIds.length === 0 || expense.participantIds.length === members.length
                ? "全员"
                : expense.participantIds
                    .map((id) => {
                      return members.find((member) => member.id === id)?.name || "未命名";
                    })
                    .join("、");
            lines.push(
              `· ${expense.title.trim() || "未命名"} ${formatMoney(toCents(expense.amount))} 元（${payerName} 垫付，${shared}）`,
            );
          });
        });
    }

    lines.push("");
    result.balances.forEach((item) => {
      const tag =
        item.balance > 0
          ? `应收 ${formatMoney(item.balance)}`
          : item.balance < 0
            ? `应付 ${formatMoney(-item.balance)}`
            : "已平";
      lines.push(`${item.name || "未命名"}：垫付 ${formatMoney(item.paid)}，应摊 ${formatMoney(item.share)}，${tag}`);
    });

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
    <ToolPage title="AA 分摊" description="一行人的花费按人头均摊，算出谁该收谁该付">
      <ToolPanel>
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-semibold tracking-tight">行程</p>
          <div className="flex items-center gap-2">
            <Popover open={moreOpen} onOpenChange={setMoreOpen}>
              <PopoverTrigger
                render={
                  <Button variant="outline" size="sm">
                    <Icon name="ChevronDown" />
                    更多
                  </Button>
                }
              />
              <PopoverContent align="end" className="w-44 gap-1 rounded-xl p-1">
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start"
                  onClick={() => {
                    setMoreOpen(false);
                    fileRef.current?.click();
                  }}
                >
                  <Icon name="Upload" />
                  导入行程
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start"
                  onClick={() => {
                    setMoreOpen(false);
                    handleExportTrips();
                  }}
                >
                  <Icon name="Download" />
                  导出 JSON
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start"
                  disabled={!hasSettlement}
                  onClick={() => {
                    setMoreOpen(false);
                    handleExport();
                  }}
                >
                  <Icon name="Download" />
                  {exported ? "已导出图片" : "导出图片"}
                </Button>
                <div className="my-1 border-t border-border" />
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start"
                  disabled={!currentTrip}
                  onClick={() => {
                    setMoreOpen(false);
                    openTripDialog("rename");
                  }}
                >
                  <Icon name="FilePen" />
                  重命名行程
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start text-destructive hover:text-destructive"
                  disabled={!currentTrip}
                  onClick={() => {
                    setMoreOpen(false);
                    openTripDialog("delete");
                  }}
                >
                  <Icon name="Trash2" />
                  删除行程
                </Button>
              </PopoverContent>
            </Popover>
            <Button size="sm" onClick={newTrip}>
              <Icon name="Plus" />
              新建行程
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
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
              <SelectTrigger className="h-8 w-full min-w-0" aria-label="选择行程">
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
            className="h-8 w-36 shrink-0 text-xs"
          />
          <Button variant="outline" size="sm" className="shrink-0" onClick={() => openTripDialog("save")}>
            另存为
          </Button>
        </div>

        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={handleImportFile}
        />

        <p className="text-xs text-muted-foreground">
          {currentTrip
            ? `当前：${currentTrip.name} · ${currentTrip.date} · 共 ${trips.length} 条`
            : `草稿（${tripDate}），点「另存为」保存`}
          {tripHint ? ` · ${tripHint}` : ""}
        </p>
      </ToolPanel>

      <ToolPanel>
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-semibold tracking-tight">同行成员</p>
          <Button variant="ghost" size="sm" className="text-muted-foreground" onClick={reset}>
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
          <div className="flex flex-wrap gap-2">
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
      </ToolPanel>

      <ToolPanel>
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-semibold tracking-tight">支出明细</p>
            <p className="text-xs text-muted-foreground">按住行首拖动排序，拖到别的天即可改日期</p>
          </div>
          <Button variant="outline" size="sm" onClick={addDay}>
            <Icon name="Plus" />
            添加一天
          </Button>
        </div>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          modifiers={[restrictToVerticalAxis]}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
          onDragCancel={handleDragCancel}
        >
          <div ref={listRef} className="flex flex-col gap-4">
            {Object.keys(groups)
              .toSorted((a, b) => Number(a) - Number(b))
              .map((key) => {
                const ids = groups[key];
                return (
                  <div key={key} className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-medium">
                        Day {key}
                        <span className="ml-1.5 font-normal text-muted-foreground">
                          · {formatDayDate(tripDate, Number(key))}
                        </span>
                      </p>
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="xs" onClick={() => addExpense(Number(key))}>
                          <Icon name="Plus" />
                          添加
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon-xs"
                          aria-label={`删除 Day ${key}`}
                          className="text-muted-foreground"
                          disabled={dayCount <= 1}
                          onClick={() => {
                            const day = Number(key);
                            if ((groups[key] ?? []).length === 0) {
                              removeDay(day);
                            } else {
                              setDayToRemove(day);
                            }
                          }}
                        >
                          <Icon name="Trash2" />
                        </Button>
                      </div>
                    </div>
                    <SortableContext items={ids} strategy={verticalListSortingStrategy}>
                      <DayZone dayKey={key} day={Number(key)} isEmpty={ids.length === 0}>
                        {ids.map((id) => {
                          const expense = expenses.find((item) => item.id === id);
                          if (!expense) {
                            return null;
                          }
                          return (
                            <ExpenseRow
                              key={id}
                              expense={expense}
                              members={members}
                              onUpdate={updateExpense}
                              onRemove={removeExpense}
                              onEditParticipants={setParticipantsForId}
                            />
                          );
                        })}
                      </DayZone>
                    </SortableContext>
                  </div>
                );
              })}
          </div>
          <DragOverlay dropAnimation={null}>
            {activeExpense ? (
              <DragCard
                expense={activeExpense}
                payerName={members.find((member) => member.id === activeExpense.payerId)?.name || "未选付款人"}
              />
            ) : null}
          </DragOverlay>
        </DndContext>
      </ToolPanel>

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
                  className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-2 text-xs hover:bg-muted/60"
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

      <Dialog
        open={dayToRemove !== null}
        onOpenChange={(open) => {
          if (!open) {
            setDayToRemove(null);
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>删除 Day {dayToRemove}</DialogTitle>
            <DialogDescription>
              {dayToRemove === null
                ? ""
                : `这一天有 ${storeGroups[String(dayToRemove)]?.length ?? 0} 笔支出，删除后这些支出会并到 Day ${
                    dayToRemove > 1 ? dayToRemove - 1 : 2
                  }，后面的天会往前挪一位。`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDayToRemove(null)}>
              取消
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                if (dayToRemove !== null) {
                  removeDay(dayToRemove);
                }
                setDayToRemove(null);
              }}
            >
              删除
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ToolPanel>
        {!hasSettlement ? (
          <p className="py-6 text-center text-xs text-muted-foreground">填好成员与支出后，这里会给出结算方案</p>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold tracking-tight">结算</p>
              <Button variant="outline" size="sm" onClick={handleCopy}>
                <Icon name="Copy" />
                {copied ? "已复制" : "复制结果"}
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 rounded-lg border border-border/70 bg-muted/30 p-4">
              <div className="flex flex-col gap-1">
                <span className="text-xs text-muted-foreground">总花费</span>
                <span className="text-lg font-semibold tracking-tight tabular-nums">
                  {formatMoney(result.total)} 元
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs text-muted-foreground">人数</span>
                <span className="text-lg font-semibold tracking-tight tabular-nums">{members.length} 人</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs text-muted-foreground">人均</span>
                <span className="text-lg font-semibold tracking-tight tabular-nums">
                  {formatMoney(result.perPerson)} 元
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              {result.balances.map((item) => {
                const isCreditor = item.balance > 0;
                const isDebtor = item.balance < 0;
                return (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between gap-3 rounded-md px-3 py-2 text-sm ${
                      isCreditor ? "bg-primary/8 text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    <span className="min-w-0 flex-1 truncate font-medium">{item.name || "未命名"}</span>
                    <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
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

            <div className="flex flex-col gap-2">
              <p className="text-xs font-medium">消费构成</p>
              <div className="flex flex-col gap-2">
                {categories.map((item) => {
                  return (
                    <div key={item.key} className="flex items-center gap-2 text-xs">
                      <span className="w-8 shrink-0 text-muted-foreground">{item.key}</span>
                      <div className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary/70"
                          style={{ width: `${Math.max(item.ratio * 100, 2)}%` }}
                        />
                      </div>
                      <span className="w-16 shrink-0 text-right tabular-nums">{formatMoney(item.amount)} 元</span>
                      <span className="w-9 shrink-0 text-right text-muted-foreground tabular-nums">
                        {(item.ratio * 100).toFixed(0)}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-xs font-medium">转账方案</p>
              {result.transfers.length === 0 ? (
                <p className="text-xs text-muted-foreground">所有人刚好付清，不用转账</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {result.transfers.map((item) => {
                    return (
                      <span
                        key={`${item.fromId}-${item.toId}`}
                        className="rounded-md border border-border px-2 py-1 text-xs tabular-nums"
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
      </ToolPanel>
    </ToolPage>
  );
};
