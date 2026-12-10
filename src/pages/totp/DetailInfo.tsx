import { Button } from "@workspace/ui/components/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@workspace/ui/components/field";
import { Input } from "@workspace/ui/components/input";
import { Separator } from "@workspace/ui/components/separator";
import { type FC, useMemo, useState } from "react";

import { Icon } from "@/components/ui/Icon";

import { createTotp, generateSecret, isSecretValid, normalizeSecret, PERIOD, parseOtpauthUri } from "./totp-utils";
import { TotpCard } from "./TotpCard";
import type { TotpDraft, TotpI } from "./typings";

interface Props {
  account: TotpI | null;
  step: number;
  remaining: number;
  percent: number;
  onSave: (draft: TotpDraft, id?: string) => string | null;
  onCancel: () => void;
  onRemove: (id: string) => void;
}

export const DetailInfo: FC<Props> = ({ account, step, remaining, percent, onSave, onCancel, onRemove }) => {
  const [issuer, setIssuer] = useState<string>("");
  const [accountName, setAccountName] = useState<string>("");
  const [secret, setSecret] = useState<string>("");
  const [uriInput, setUriInput] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [syncedId, setSyncedId] = useState<string | null>(account?.id ?? null);

  // 切换到另一个账号时重置表单：按 id 比较，避免父组件重建对象导致的误判
  if ((account?.id ?? null) !== syncedId) {
    setSyncedId(account?.id ?? null);
    setIssuer(account?.issuer ?? "");
    setAccountName(account?.account ?? "");
    setSecret(account?.secretKey ?? "");
    setUriInput("");
    setError(null);
  }

  const totp = useMemo(() => createTotp(issuer, accountName, secret), [issuer, accountName, secret]);
  const token = useMemo(() => totp?.generate({ timestamp: step * PERIOD * 1000 }) ?? "", [totp, step]);

  const handleSave = () => {
    const nextIssuer = issuer.trim();
    if (!nextIssuer) {
      setError("请填写 Issuer");
      return;
    }
    if (!isSecretValid(secret)) {
      setError("Secret 必须是至少 8 位的 Base32 字符串");
      return;
    }

    setError(null);
    const message = onSave(
      { issuer: nextIssuer, account: accountName.trim() || undefined, secretKey: normalizeSecret(secret) },
      account?.id,
    );
    if (message) {
      setError(message);
    }
  };

  const handleImport = () => {
    const parsed = parseOtpauthUri(uriInput);
    if (!parsed) {
      setError("无法解析该链接，请确认是以 otpauth://totp/ 开头的链接");
      return;
    }
    setIssuer(parsed.issuer);
    setAccountName(parsed.account);
    setSecret(parsed.secretKey);
    setUriInput("");
    setError(null);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-sm font-medium">{account ? "编辑账号" : "新增账号"}</h2>
          <p className="mt-1 text-xs text-muted-foreground">密钥只保存在浏览器 localStorage，请勿在公用设备使用</p>
        </div>
        {account ? (
          <Button variant="ghost" size="sm" className="text-destructive" onClick={() => onRemove(account.id)}>
            <Icon name="Trash2" className="h-3.5 w-3.5" />
            删除
          </Button>
        ) : null}
      </div>

      <FieldGroup className="gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="totp-issuer">
              Issuer <span className="text-destructive">*</span>
            </FieldLabel>
            <Input
              id="totp-issuer"
              placeholder="GitHub"
              value={issuer}
              onChange={(event) => setIssuer(event.target.value)}
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="totp-account">Account</FieldLabel>
            <Input
              id="totp-account"
              placeholder="me@example.com"
              value={accountName}
              onChange={(event) => setAccountName(event.target.value)}
            />
          </Field>
        </div>

        <Field>
          <FieldLabel htmlFor="totp-secret">
            Secret <span className="text-destructive">*</span>
          </FieldLabel>
          <div className="flex gap-2">
            <Input
              id="totp-secret"
              className="font-mono"
              placeholder="JBSWY3DPEHPK3PXP"
              value={secret}
              onChange={(event) => setSecret(event.target.value)}
            />
            <Button
              variant="outline"
              size="icon"
              aria-label="生成随机密钥"
              onClick={() => {
                setSecret(generateSecret());
                setError(null);
              }}
            >
              <Icon name="RefreshCcw" />
            </Button>
          </div>
          {secret && !isSecretValid(secret) ? (
            <FieldDescription className="text-destructive">不是合法的 Base32 字符串</FieldDescription>
          ) : (
            <FieldDescription>支持粘贴带空格或小写的密钥，保存时会自动规范化</FieldDescription>
          )}
        </Field>

        <Field>
          <FieldLabel htmlFor="totp-uri">从 otpauth:// 链接导入</FieldLabel>
          <div className="flex gap-2">
            <Input
              id="totp-uri"
              placeholder="otpauth://totp/GitHub:me@example.com?secret=..."
              value={uriInput}
              onChange={(event) => setUriInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") handleImport();
              }}
            />
            <Button variant="outline" onClick={handleImport} disabled={!uriInput.trim()}>
              解析
            </Button>
          </div>
          <FieldDescription>解析后会自动填入上面的字段，仍需点「保存」才会加入列表</FieldDescription>
        </Field>
      </FieldGroup>

      {error ? <p className="text-xs text-destructive">{error}</p> : null}

      <div className="flex gap-2">
        <Button onClick={handleSave}>{account ? "保存修改" : "保存账号"}</Button>
        {account ? (
          <Button variant="outline" onClick={onCancel}>
            取消
          </Button>
        ) : null}
      </div>

      <Separator />

      <TotpCard totp={totp} token={token} remaining={remaining} percent={percent} />
    </div>
  );
};
