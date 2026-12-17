import { Button } from "@workspace/ui/components/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@workspace/ui/components/dialog";
import { Input } from "@workspace/ui/components/input";
import { cn } from "@workspace/ui/lib/utils";
import { useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { useNavigate } from "react-router";

import { Icon } from "@/components/Icon";
import { menuData } from "@/layouts/next-menu-data";
import { flattenMenu, type FlatMenuItem } from "@/lib/utils";

interface CommandMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** ⌘K 命令面板：按名称、说明、路径模糊筛选工具，回车打开 */
export function CommandMenu({ open, onOpenChange }: CommandMenuProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevOpen, setPrevOpen] = useState(open);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const entries = useMemo<FlatMenuItem[]>(
    () => [
      { name: "首页", tips: "工具箱首页，搜索或粘贴内容", path: "/", group: "导航", keywords: ["home", "首页"] },
      ...flattenMenu(menuData),
    ],
    [],
  );

  const filtered = useMemo(() => {
    const keywords = query.trim().toLowerCase().split(/\s+/).filter(Boolean);

    if (keywords.length === 0) {
      return entries;
    }

    return entries.filter((entry) => {
      const haystack = [entry.name, entry.tips, entry.path, entry.group, ...(entry.keywords ?? [])]
        .join(" ")
        .toLowerCase();
      return keywords.every((keyword) => haystack.includes(keyword));
    });
  }, [entries, query]);

  // 每次重新打开都清空关键词并回到第一项（与 props 同步，不额外走 effect）
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setQuery("");
      setActiveIndex(0);
    }
  }

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${activeIndex}"]`)?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  const go = (path: string) => {
    onOpenChange(false);
    navigate(path);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, Math.max(filtered.length - 1, 0)));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === "Enter") {
      const entry = filtered[activeIndex];
      if (entry) {
        event.preventDefault();
        go(entry.path);
      }
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        initialFocus={inputRef}
        className="top-[12vh]! translate-y-0! gap-0 overflow-hidden p-0 sm:max-w-xl!"
      >
        <DialogTitle className="sr-only">搜索工具</DialogTitle>
        <DialogDescription className="sr-only">输入关键词筛选工具，回车即可打开</DialogDescription>

        <div className="flex items-center gap-2 border-b px-3">
          <Icon name="Search" className="h-4 w-4 shrink-0 text-muted-foreground" />
          <Input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="搜索工具，例如 JSON、二维码、时间戳"
            className="h-11 w-full flex-1 rounded-none border-0! bg-transparent! px-0 text-sm! outline-none focus-visible:ring-0!"
          />
        </div>

        {filtered.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-muted-foreground">没有找到「{query.trim()}」相关的工具</p>
        ) : (
          <ul ref={listRef} className="max-h-[60vh] overflow-y-auto p-1.5">
            {filtered.map((entry, index) => (
              <li key={entry.path}>
                <button
                  type="button"
                  data-index={index}
                  onMouseMove={() => {
                    if (activeIndex !== index) {
                      setActiveIndex(index);
                    }
                  }}
                  onClick={() => {
                    go(entry.path);
                  }}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors",
                    index === activeIndex ? "bg-muted" : "",
                  )}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm">{entry.name}</span>
                    {entry.tips ? (
                      <span className="block truncate text-xs text-muted-foreground">{entry.tips}</span>
                    ) : null}
                  </span>
                  <span className="shrink-0 text-[11px] text-muted-foreground">{entry.group}</span>
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center justify-between border-t px-3 py-2 text-[11px] text-muted-foreground">
          <span>↑↓ 选择 · Enter 打开</span>
          <span>Esc 关闭</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** 顶栏里的搜索入口：桌面端展示为居中命令条，移动端只留图标 */
export function CommandMenuTrigger({
  onClick,
  variant = "default",
}: {
  onClick: () => void;
  variant?: "default" | "bar" | "icon";
}) {
  if (variant === "icon") {
    return (
      <Button
        variant="outline"
        size="icon-sm"
        aria-label="搜索工具"
        className="rounded-full text-muted-foreground"
        onClick={onClick}
      >
        <Icon name="Search" />
      </Button>
    );
  }

  if (variant === "bar") {
    return (
      <Button
        variant="outline"
        size="sm"
        aria-label="搜索工具或粘贴内容"
        className="w-72 justify-start rounded-full px-3 text-muted-foreground"
        onClick={onClick}
      >
        <Icon name="Search" />
        <span className="truncate">搜索工具或粘贴内容…</span>
        <kbd className="ml-auto rounded border border-border px-1.5 py-0.5 font-mono text-[10px] tracking-tight">
          ⌘K
        </kbd>
      </Button>
    );
  }

  return (
    <Button
      variant="outline"
      size="sm"
      aria-label="搜索工具"
      className="rounded-full px-2.5 text-muted-foreground sm:px-3"
      onClick={onClick}
    >
      <Icon name="Search" />
      <span className="hidden sm:inline">搜索工具</span>
      <kbd className="ml-1 hidden rounded border border-border px-1.5 py-0.5 font-mono text-[10px] tracking-tight md:inline">
        ⌘K
      </kbd>
    </Button>
  );
}
