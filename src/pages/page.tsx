import { Card, CardContent, CardHeader, CardTitle } from "@workspace/ui/components/card";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@workspace/ui/components/input-group";
import type { FC, KeyboardEvent } from "react";
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";

import { Icon } from "@/components/Icon";
import { useRecentTools } from "@/hooks/use-recent-tools";
import { menuData } from "@/layouts/next-menu-data";
import { applySmartAction, detectSmartAction, type SmartAction } from "@/lib/smart-paste";
import { flattenMenu, isMenuGroup } from "@/lib/utils";

const SectionTitle: FC<{ children: string }> = ({ children }) => (
  <h2 className="text-xs font-medium tracking-wider text-muted-foreground uppercase">{children}</h2>
);

const Component: FC = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const recentPaths = useRecentTools();

  const entries = useMemo(() => flattenMenu(menuData), []);
  const recentEntries = useMemo(
    () =>
      recentPaths
        .map((path) => entries.find((entry) => entry.path === path))
        .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry)),
    [entries, recentPaths],
  );

  const trimmed = query.trim();
  const smart = useMemo(() => detectSmartAction(trimmed), [trimmed]);

  const matched = useMemo(() => {
    const keywords = trimmed.toLowerCase().split(/\s+/).filter(Boolean);

    if (keywords.length === 0) {
      return [];
    }

    return entries.filter((entry) => {
      const haystack = [entry.name, entry.tips, entry.path, entry.group, ...(entry.keywords ?? [])]
        .join(" ")
        .toLowerCase();
      return keywords.every((keyword) => haystack.includes(keyword));
    });
  }, [entries, trimmed]);

  const openSmart = (action: SmartAction) => {
    applySmartAction(action);
    setQuery("");
    navigate(action.path);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Enter") {
      return;
    }

    event.preventDefault();

    if (smart) {
      openSmart(smart);
    } else if (matched[0]) {
      setQuery("");
      navigate(matched[0].path);
    }
  };

  return (
    <div className="mx-auto flex min-h-full w-full max-w-5xl flex-col gap-8 p-4 md:p-6">
      <section className="flex flex-col gap-4 pt-2 md:pt-8">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">Toolbox</p>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">本地工具集</h1>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            搜索工具、粘贴一段内容，或从下方选择一个开始。所有计算都在浏览器本地完成。
          </p>
        </div>

        <InputGroup className="h-12 max-w-2xl">
          <InputGroupAddon align="inline-start">
            <Icon name="Search" className="text-muted-foreground" />
          </InputGroupAddon>
          <InputGroupInput
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
            }}
            onKeyDown={handleKeyDown}
            placeholder="搜索工具，或粘贴 URL / 时间戳 / Base64…"
            aria-label="搜索工具或粘贴内容"
            className="text-base md:text-sm"
          />
          {query ? (
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                size="icon-xs"
                aria-label="清空"
                title="清空"
                onClick={() => {
                  setQuery("");
                }}
              >
                <Icon name="X" />
              </InputGroupButton>
            </InputGroupAddon>
          ) : null}
        </InputGroup>
      </section>

      {trimmed.length > 0 ? (
        <section className="flex max-w-2xl flex-col gap-3">
          <SectionTitle>匹配结果</SectionTitle>

          {smart ? (
            <button
              type="button"
              onClick={() => {
                openSmart(smart);
              }}
              className="flex items-center gap-3 rounded-xl border bg-card px-4 py-3 text-left transition-colors hover:bg-muted"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border bg-background text-muted-foreground">
                <Icon name="ArrowLeftRight" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium">{smart.label}</span>
                <span className="block truncate font-mono text-xs text-muted-foreground">{trimmed}</span>
              </span>
              <span className="shrink-0 text-xs text-muted-foreground">Enter</span>
            </button>
          ) : null}

          {matched.length > 0 ? (
            <ul className="flex flex-col gap-1">
              {matched.map((entry) => (
                <li key={entry.path}>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      navigate(entry.path);
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-muted"
                  >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border bg-card text-muted-foreground">
                      {entry.icon ?? <Icon name="Search" />}
                    </span>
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
          ) : !smart ? (
            <p className="rounded-xl border border-dashed px-4 py-8 text-center text-sm text-muted-foreground">
              没有找到「{trimmed}」相关的工具
            </p>
          ) : null}
        </section>
      ) : (
        <>
          {recentEntries.length > 0 ? (
            <section className="flex flex-col gap-3">
              <SectionTitle>最近使用</SectionTitle>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {recentEntries.map((entry) => (
                  <Link
                    key={entry.path}
                    to={entry.path}
                    className="flex min-w-0 items-center gap-2.5 rounded-xl border bg-card px-3 py-2.5 transition-colors hover:bg-muted"
                  >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border bg-background text-muted-foreground">
                      {entry.icon ?? <Icon name="Clock" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm">{entry.name}</span>
                      <span className="block truncate text-xs text-muted-foreground">{entry.group}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          <section className="flex flex-col gap-3">
            <SectionTitle>全部工具</SectionTitle>
            <div className="grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
              {menuData.map((node) => {
                if (!isMenuGroup(node)) {
                  return (
                    <Link
                      key={node.path}
                      to={node.path}
                      className="flex items-center gap-2 rounded-xl border bg-card px-4 py-3 text-sm transition-colors hover:bg-muted"
                    >
                      {node.icon}
                      <span>{node.name}</span>
                    </Link>
                  );
                }

                return (
                  <Card key={node.name} size="sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-sm">
                        <span className="text-muted-foreground">{node.icon}</span>
                        {node.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-0.5">
                      {node.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          className="-mx-2 flex items-start gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-muted"
                        >
                          <span className="mt-0.5 shrink-0 text-muted-foreground">{child.icon ?? node.icon}</span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm">{child.name}</span>
                            {child.tips ? (
                              <span className="line-clamp-2 block text-xs leading-relaxed text-muted-foreground">
                                {child.tips}
                              </span>
                            ) : null}
                          </span>
                        </Link>
                      ))}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>
        </>
      )}

      <p className="text-xs text-muted-foreground">
        按 <kbd className="rounded border border-border px-1 py-0.5 font-mono text-[10px]">⌘K</kbd> 或{" "}
        <kbd className="rounded border border-border px-1 py-0.5 font-mono text-[10px]">Ctrl K</kbd> 随时打开命令面板
      </p>
    </div>
  );
};

export default Component;
