import { Button } from "@workspace/ui/components/button";
import { cn } from "@workspace/ui/lib/utils";
import { useMemo } from "react";

import { Icon } from "@/components/Icon";

import { createTotp, PERIOD } from "./totp-utils";
import type { TotpI } from "./typings";

interface Props {
  accounts: TotpI[];
  selectedId: string | null;
  step: number;
  onCreate: () => void;
  onSelect: (id: string) => void;
  onRemove: (id: string) => void;
}

export const AccountList = ({ accounts, selectedId, step, onCreate, onSelect, onRemove }: Props) => {
  const tokens = useMemo(() => {
    const timestamp = step * PERIOD * 1000;
    return new Map(
      accounts.map((item) => [
        item.id,
        createTotp(item.issuer, item.account ?? "", item.secretKey)?.generate({ timestamp }) ?? "",
      ]),
    );
  }, [accounts, step]);

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-2 border-b px-3 py-2">
        <span className="text-sm font-medium">
          账号 <span className="text-muted-foreground tabular-nums">{accounts.length}</span>
        </span>
        <Button variant="outline" size="sm" onClick={onCreate}>
          <Icon name="Plus" className="h-3.5 w-3.5" />
          新增
        </Button>
      </div>

      <div className="flex max-h-[calc(100vh-260px)] flex-1 flex-col gap-1.5 overflow-y-auto p-2">
        {accounts.length === 0 ? (
          <p className="text-muted-foreground px-2 py-8 text-center text-xs leading-relaxed">
            还没有账号
            <br />
            点右上角「新增」，或粘贴 otpauth:// 链接导入
          </p>
        ) : null}

        {accounts.map((item) => {
          const token = tokens.get(item.id) ?? "";
          return (
            <div
              key={item.id}
              className={cn(
                "group flex items-stretch gap-1 rounded-md border transition-colors",
                item.id === selectedId ? "border-primary/50 bg-accent" : "hover:bg-accent/60",
              )}
            >
              <button type="button" className="min-w-0 flex-1 px-3 py-2 text-left" onClick={() => onSelect(item.id)}>
                <div className="truncate text-sm font-medium">{item.issuer || "未命名"}</div>
                {item.account ? <div className="text-muted-foreground truncate text-xs">{item.account}</div> : null}
                <div className="mt-1 font-mono text-base tracking-[0.15em] tabular-nums">
                  {token ? `${token.slice(0, 3)} ${token.slice(3)}` : "— — —"}
                </div>
              </button>

              <button
                type="button"
                aria-label="删除账号"
                className="text-muted-foreground hover:text-destructive px-2 opacity-0 transition-opacity group-hover:opacity-100"
                onClick={() => onRemove(item.id)}
              >
                <Icon name="Trash2" className="h-3.5 w-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
