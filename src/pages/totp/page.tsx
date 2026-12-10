import { Card } from "@workspace/ui/components/card";
import { useLocalStorageState } from "ahooks";
import { nanoid } from "nanoid";
import { type FC, useEffect, useState } from "react";

import PageContainer from "@/components/PageContainer";

import { AccountList } from "./AccountList";
import { DetailInfo } from "./DetailInfo";
import type { TotpDraft, TotpI } from "./typings";
import { useTotpClock } from "./useTotpClock";

export const Component: FC = () => {
  const [accounts, setAccounts] = useLocalStorageState<TotpI[]>("totps", { defaultValue: [] });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { step, remaining, percent } = useTotpClock();

  const list = accounts ?? [];

  // 兼容早期只存 issuer/account/secretKey 的旧数据：补齐 id
  useEffect(() => {
    if (accounts?.some((item) => !item.id)) {
      setAccounts(accounts.map((item) => ({ ...item, id: item.id ?? nanoid() })));
    }
  }, [accounts, setAccounts]);

  const selected = list.find((item) => item.id === selectedId) ?? null;

  const handleSave = (draft: TotpDraft, id?: string): string | null => {
    const duplicated = list.some(
      (item) =>
        item.id !== id &&
        item.issuer === draft.issuer &&
        (item.account ?? "") === (draft.account ?? "") &&
        item.secretKey === draft.secretKey,
    );
    if (duplicated) {
      return "已存在完全相同的账号";
    }

    if (id) {
      setAccounts(list.map((item) => (item.id === id ? { ...item, ...draft } : item)));
      return null;
    }

    const nextId = nanoid();
    setAccounts([...list, { id: nextId, ...draft }]);
    setSelectedId(nextId);
    return null;
  };

  const handleRemove = (id: string) => {
    setAccounts(list.filter((item) => item.id !== id));
    if (selectedId === id) {
      setSelectedId(null);
    }
  };

  return (
    <PageContainer>
      <Card className="gap-0 overflow-hidden py-0">
        <div className="grid lg:grid-cols-[300px_minmax(0,1fr)]">
          <div className="border-b lg:border-r lg:border-b-0">
            <AccountList
              accounts={list}
              selectedId={selectedId}
              step={step}
              onCreate={() => setSelectedId(null)}
              onSelect={setSelectedId}
              onRemove={handleRemove}
            />
          </div>

          <div className="p-4">
            <DetailInfo
              account={selected}
              step={step}
              remaining={remaining}
              percent={percent}
              onSave={handleSave}
              onCancel={() => setSelectedId(null)}
              onRemove={handleRemove}
            />
          </div>
        </div>
      </Card>
    </PageContainer>
  );
};
