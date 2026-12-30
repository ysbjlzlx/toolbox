import { Button } from "@workspace/ui/components/button";
import { Checkbox } from "@workspace/ui/components/checkbox";
import { FieldLabel } from "@workspace/ui/components/field";
import { Input } from "@workspace/ui/components/input";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@workspace/ui/components/input-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@workspace/ui/components/tabs";
import { Textarea } from "@workspace/ui/components/textarea";
import { useLocalStorageState } from "ahooks";
import { QRCodeCanvas } from "qrcode.react";
import type { FC } from "react";
import { useCallback, useMemo, useRef, useState } from "react";

import { Icon, type IconName } from "@/components/Icon";
import { ToolPage, ToolPanel } from "@/components/ToolPage";

/** 内容为空时展示的默认二维码 */
const DEFAULT_VALUE = "toolbox.fanfou.dev";

/** 导出尺寸：信用卡 85.6 × 54 mm，按 96dpi 折算，得到 324 × 204 */
const CARD_WIDTH_MM = 85.6;
const CARD_HEIGHT_MM = 54;
const EXPORT_DPI = 150;

/** 版面按 96dpi 的卡片尺寸设计，换 dpi 时整体等比放大，不改排版意图 */
const BASE_DPI = 96;
const px = (value: number) => Math.round(value * (EXPORT_DPI / BASE_DPI));

const mmToPx = (mm: number) => Math.round((mm / 25.4) * EXPORT_DPI);

const IMAGE_WIDTH = mmToPx(CARD_WIDTH_MM);
const IMAGE_HEIGHT = mmToPx(CARD_HEIGHT_MM);

const FONT_STACK = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif';
const MONO_STACK = '"SF Mono", "JetBrains Mono", Menlo, Consolas, monospace';

type WifiEncryption = "WPA" | "WEP" | "nopass";

type QrcodeTab = "text" | "url" | "wifi";

const TAB_KEYS = new Set<string>(["text", "url", "wifi"]);

/** localStorage 键名前缀，避免和其他页面串味 */
const STORAGE_PREFIX = "qrcode:";

const isQrcodeTab = (value: unknown): value is QrcodeTab => typeof value === "string" && TAB_KEYS.has(value);

/** 三个 tab 共用一份历史，点一条就切到对应 tab 并回填 */
const HISTORY_LIMIT = 12;

type WifiHistoryValue = {
  ssid: string;
  password: string;
  encryption: WifiEncryption;
  hidden: boolean;
};

type HistoryEntry =
  | { id: string; kind: "text"; value: string; at: number }
  | { id: string; kind: "url"; value: string; at: number }
  | { id: string; kind: "wifi"; value: WifiHistoryValue; at: number };

const wifiSignature = (value: WifiHistoryValue) =>
  `${value.ssid}|${value.encryption}|${value.password}|${value.hidden}`;

/** 同一份内容只留一条，重复使用就提到最前 */
const historyKey = (entry: HistoryEntry) =>
  entry.kind === "wifi" ? `wifi:${wifiSignature(entry.value)}` : `${entry.kind}:${entry.value}`;

const pushHistory = (list: HistoryEntry[], entry: HistoryEntry) =>
  [entry, ...list.filter((item) => historyKey(item) !== historyKey(entry))].slice(0, HISTORY_LIMIT);

const isWifiHistoryValue = (value: unknown): value is WifiHistoryValue => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const wifi = value as WifiHistoryValue;

  return (
    typeof wifi.ssid === "string" &&
    typeof wifi.password === "string" &&
    typeof wifi.hidden === "boolean" &&
    encryptionOptions.some((option) => option.value === wifi.encryption)
  );
};

const isHistoryEntry = (value: unknown): value is HistoryEntry => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const entry = value as HistoryEntry;

  if (typeof entry.id !== "string" || typeof entry.at !== "number") {
    return false;
  }

  if (entry.kind === "wifi") {
    return isWifiHistoryValue(entry.value);
  }

  return (entry.kind === "text" || entry.kind === "url") && typeof entry.value === "string";
};

const isHistoryList = (value: unknown): value is HistoryEntry[] =>
  Array.isArray(value) && value.every((item) => isHistoryEntry(item));

const KIND_LABEL: Record<QrcodeTab, string> = { text: "文本", url: "网址", wifi: "Wi-Fi" };

const KIND_ICON: Record<QrcodeTab, IconName> = { text: "Pilcrow", url: "Link", wifi: "Wifi" };

const historyTitle = (entry: HistoryEntry) => (entry.kind === "wifi" ? entry.value.ssid : entry.value);

const historyMeta = (entry: HistoryEntry) => {
  if (entry.kind !== "wifi") {
    return KIND_LABEL[entry.kind];
  }

  const { encryption, password } = entry.value;

  if (encryption === "nopass") {
    return "Wi-Fi · 无需密码";
  }

  // 列表里只露长度，明文要回填后点眼睛再看
  return `Wi-Fi · 密码 ${password ? "•".repeat(Math.min(password.length, 12)) : "未填写"}`;
};

const pad2 = (value: number) => String(value).padStart(2, "0");

const formatHistoryTime = (at: number) => {
  const date = new Date(at);

  return `${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
};

const encryptionOptions: { value: WifiEncryption; label: string }[] = [
  { value: "WPA", label: "WPA / WPA2 / WPA3" },
  { value: "WEP", label: "WEP" },
  { value: "nopass", label: "无密码" },
];

/** Wi-Fi 二维码规范中，反斜杠与这几个符号需要转义 */
const escapeWifiValue = (value: string) => value.replace(/([\\;,:"])/g, "\\$1");

const buildWifiValue = ({
  ssid,
  password,
  encryption,
  hidden,
}: {
  ssid: string;
  password: string;
  encryption: WifiEncryption;
  hidden: boolean;
}) => {
  if (ssid.length === 0) {
    return "";
  }

  const parts = [`T:${encryption}`, `S:${escapeWifiValue(ssid)}`];

  if (encryption !== "nopass") {
    parts.push(`P:${escapeWifiValue(password)}`);
  }

  if (hidden) {
    parts.push("H:true");
  }

  return `WIFI:${parts.join(";")};;`;
};

/** 单行文本超出宽度时截断并加省略号 */
const fitText = (ctx: CanvasRenderingContext2D, text: string, maxWidth: number) => {
  if (ctx.measureText(text).width <= maxWidth) {
    return text;
  }

  let clipped = text;

  while (clipped.length > 1 && ctx.measureText(`${clipped}…`).width > maxWidth) {
    clipped = clipped.slice(0, -1);
  }

  return `${clipped}…`;
};

/** 逐级缩小字号直到放进一行，避免内容被省略号吞掉 */
const fitFontSize = (
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  { max, min, weight, family }: { max: number; min: number; weight: string; family: string },
) => {
  for (let size = max; size >= min; size -= 1) {
    ctx.font = `${weight} ${size}px ${family}`;
    if (ctx.measureText(text).width <= maxWidth) {
      return size;
    }
  }

  return min;
};

const saveCardImage = ({
  ssid,
  passwordText,
  hint,
  qrCanvas,
}: {
  ssid: string;
  passwordText: string;
  hint: string;
  qrCanvas: HTMLCanvasElement | null;
}) => {
  const canvas = document.createElement("canvas");
  canvas.width = IMAGE_WIDTH;
  canvas.height = IMAGE_HEIGHT;

  const ctx = canvas.getContext("2d");

  if (!ctx) {
    return;
  }

  // 版面按 96dpi 的 324 × 204 设计，此处所有数值都过 px() 等比放大
  const padding = px(14);
  const qrSize = px(92);
  const gutter = px(10);
  const footerY = IMAGE_HEIGHT - padding - px(12);
  const contentTop = padding;
  const contentBottom = footerY - px(8);

  // 背景 + 边框
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, IMAGE_WIDTH, IMAGE_HEIGHT);
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = Math.max(1, px(1));
  ctx.strokeRect(0.5, 0.5, IMAGE_WIDTH - 1, IMAGE_HEIGHT - 1);

  // 二维码：缩小绘制，开平滑避免锯齿
  const qrTop = contentTop + Math.max(0, (contentBottom - contentTop - qrSize) / 2);

  if (qrCanvas) {
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(qrCanvas, IMAGE_WIDTH - padding - qrSize, qrTop, qrSize, qrSize);
  }

  const textWidth = IMAGE_WIDTH - padding * 2 - qrSize - gutter;

  ctx.textBaseline = "top";
  ctx.textAlign = "left";

  // 名称与密码优先保住完整内容，放不下就先缩字号，再退回截断
  const ssidSize = fitFontSize(ctx, ssid, textWidth, {
    max: px(21),
    min: px(12),
    weight: "700",
    family: FONT_STACK,
  });
  const passwordSize = fitFontSize(ctx, passwordText, textWidth, {
    max: px(22),
    min: px(10),
    weight: "700",
    family: MONO_STACK,
  });

  const blocks = [
    {
      text: "WIFI 连接卡",
      font: `500 ${px(8)}px ${FONT_STACK}`,
      color: "#94a3b8",
      lineHeight: px(10),
      gapAfter: px(8),
    },
    {
      text: ssid,
      font: `700 ${ssidSize}px ${FONT_STACK}`,
      color: "#0f172a",
      lineHeight: ssidSize + px(4),
      gapAfter: px(18),
    },
    {
      text: "密码",
      font: `500 ${px(8)}px ${FONT_STACK}`,
      color: "#94a3b8",
      lineHeight: px(10),
      gapAfter: px(4),
    },
    {
      text: passwordText,
      font: `700 ${passwordSize}px ${MONO_STACK}`,
      color: "#0f172a",
      lineHeight: passwordSize + px(5),
      gapAfter: px(12),
    },
    { text: hint, font: `400 ${px(9)}px ${FONT_STACK}`, color: "#64748b", lineHeight: px(12), gapAfter: 0 },
  ];

  const blockHeight = blocks.reduce((total, block) => total + block.lineHeight + block.gapAfter, 0);
  let cursorY = contentTop + Math.max(0, (contentBottom - contentTop - blockHeight) / 2);

  for (const block of blocks) {
    ctx.font = block.font;
    ctx.fillStyle = block.color;
    ctx.fillText(fitText(ctx, block.text, textWidth), padding, cursorY);
    cursorY += block.lineHeight + block.gapAfter;
  }

  // 底部分隔线 + 说明
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padding, footerY);
  ctx.lineTo(IMAGE_WIDTH - padding, footerY);
  ctx.stroke();

  ctx.fillStyle = "#94a3b8";
  ctx.font = `400 ${px(8)}px ${FONT_STACK}`;
  ctx.fillText("扫码或手动输入密码连接", padding, footerY + px(6));

  canvas.toBlob((blob) => {
    if (!blob) {
      return;
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `wifi-${ssid.replace(/[\\/:*?"<>|]/g, "_")}.png`;
    link.click();

    URL.revokeObjectURL(url);
  }, "image/png");
};

const HistoryPanel: FC<{
  entries: HistoryEntry[];
  onPick: (entry: HistoryEntry) => void;
  onRemove: (entry: HistoryEntry) => void;
  onClear: () => void;
}> = ({ entries, onPick, onRemove, onClear }) => (
  <section className="overflow-hidden rounded-xl border bg-card">
    <header className="flex items-center justify-between gap-3 border-b px-4 py-3">
      <div className="flex items-center gap-2">
        <Icon name="History" className="h-4 w-4 text-muted-foreground" />
        <h2 className="text-sm font-semibold tracking-tight">历史记录</h2>
        {entries.length > 0 ? (
          <span className="text-xs text-muted-foreground tabular-nums">{entries.length}</span>
        ) : null}
      </div>
      {entries.length > 0 ? (
        <Button variant="ghost" size="sm" onClick={onClear}>
          <Icon name="Trash2" className="h-3.5 w-3.5" />
          清空
        </Button>
      ) : null}
    </header>

    {entries.length === 0 ? (
      <p className="px-4 py-8 text-center text-xs text-muted-foreground">暂无记录，离开输入框后自动保存</p>
    ) : (
      <ul className="grid gap-1 p-2 sm:grid-cols-2">
        {entries.map((entry) => (
          <li
            key={entry.id}
            className="group flex items-center rounded-lg pr-1 transition-colors focus-within:bg-muted hover:bg-muted"
          >
            <button
              type="button"
              title={`${historyTitle(entry)} · ${historyMeta(entry)}`}
              onClick={() => {
                onPick(entry);
              }}
              className="flex min-w-0 flex-1 items-center gap-3 px-2 py-2 text-left"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-md border bg-background text-muted-foreground">
                <Icon name={KIND_ICON[entry.kind]} className="h-3.5 w-3.5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm">{historyTitle(entry)}</span>
                <span className="block truncate text-xs text-muted-foreground">{historyMeta(entry)}</span>
              </span>
              <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{formatHistoryTime(entry.at)}</span>
            </button>
            <button
              type="button"
              aria-label="删除这条记录"
              title="删除这条记录"
              onClick={() => {
                onRemove(entry);
              }}
              className="shrink-0 rounded-md p-1.5 text-muted-foreground opacity-0 transition group-hover:opacity-100 hover:bg-background hover:text-foreground focus-visible:opacity-100"
            >
              <Icon name="X" className="h-3.5 w-3.5" />
            </button>
          </li>
        ))}
      </ul>
    )}
  </section>
);

export const Component: FC = () => {
  // 全部落到 localStorage：刷新后回到上次的 tab，且录入内容不丢
  const [storedTabKey, setStoredTabKey] = useLocalStorageState<string>(`${STORAGE_PREFIX}tab`, {
    defaultValue: "text",
  });
  const [text, setText] = useLocalStorageState<string>(`${STORAGE_PREFIX}text`, { defaultValue: "" });
  const [url, setUrl] = useLocalStorageState<string>(`${STORAGE_PREFIX}url`, { defaultValue: "" });
  const [ssid, setSsid] = useLocalStorageState<string>(`${STORAGE_PREFIX}ssid`, { defaultValue: "" });
  const [password, setPassword] = useLocalStorageState<string>(`${STORAGE_PREFIX}password`, {
    defaultValue: "",
  });
  const [encryption, setEncryption] = useLocalStorageState<WifiEncryption>(`${STORAGE_PREFIX}encryption`, {
    defaultValue: "WPA",
  });
  const [hidden, setHidden] = useLocalStorageState<boolean>(`${STORAGE_PREFIX}hidden`, {
    defaultValue: false,
  });

  const [history, setHistory] = useLocalStorageState<unknown>(`${STORAGE_PREFIX}history`, {
    defaultValue: [],
  });

  // 本地数据可能被改坏，取用时统一过一遍校验
  const historyList = useMemo(() => (isHistoryList(history) ? history : []), [history]);

  // 密码是否明文展示，属于临时视图状态，不落盘
  const [passwordVisible, setPasswordVisible] = useState(false);

  // 历史值可能被改坏，这里兜底到「文本」
  const activeKey: QrcodeTab = isQrcodeTab(storedTabKey) ? storedTabKey : "text";

  const cardRef = useRef<HTMLDivElement>(null);

  const wifiPayload = useMemo(
    () => buildWifiValue({ ssid: ssid.trim(), password, encryption, hidden }),
    [ssid, password, encryption, hidden],
  );

  const payload = useMemo(() => {
    switch (activeKey) {
      case "url": {
        return url.trim();
      }
      case "wifi": {
        return wifiPayload;
      }
      default: {
        return text.trim();
      }
    }
  }, [activeKey, text, url, wifiPayload]);

  const passwordText = encryption === "nopass" ? "无需密码" : password || "未填写密码";
  const cardHint = hidden ? "该网络为隐藏网络，需在设备上手动添加后连接" : "手机相机扫码即可自动连接";

  const handleSaveImage = useCallback(() => {
    saveCardImage({
      ssid: ssid.trim(),
      passwordText,
      hint: cardHint,
      qrCanvas: cardRef.current?.querySelector("canvas") ?? null,
    });
  }, [ssid, passwordText, cardHint]);

  const rememberText = useCallback(() => {
    const value = text.trim();

    if (value.length > 0) {
      setHistory(pushHistory(historyList, { id: `text:${value}`, kind: "text", value, at: Date.now() }));
    }
  }, [text, historyList, setHistory]);

  const rememberUrl = useCallback(() => {
    const value = url.trim();

    if (value.length > 0) {
      setHistory(pushHistory(historyList, { id: `url:${value}`, kind: "url", value, at: Date.now() }));
    }
  }, [url, historyList, setHistory]);

  const rememberWifi = useCallback(() => {
    const value: WifiHistoryValue = { ssid: ssid.trim(), password, encryption, hidden };

    if (value.ssid.length > 0) {
      setHistory(pushHistory(historyList, { id: `wifi:${wifiSignature(value)}`, kind: "wifi", value, at: Date.now() }));
    }
  }, [ssid, password, encryption, hidden, historyList, setHistory]);

  // 点历史：切到对应 tab 并把参数填回去
  const applyHistory = useCallback(
    (entry: HistoryEntry) => {
      if (entry.kind === "wifi") {
        setSsid(entry.value.ssid);
        setPassword(entry.value.password);
        setEncryption(entry.value.encryption);
        setHidden(entry.value.hidden);
      } else if (entry.kind === "url") {
        setUrl(entry.value);
      } else {
        setText(entry.value);
      }

      setStoredTabKey(entry.kind);
    },
    [setSsid, setPassword, setEncryption, setHidden, setUrl, setText, setStoredTabKey],
  );

  return (
    <ToolPage title="二维码" description="为文本、网址或 Wi-Fi 生成二维码">
      <ToolPanel>
        <Tabs
          value={activeKey}
          onValueChange={(value) => {
            setStoredTabKey(isQrcodeTab(value) ? value : "text");
          }}
        >
          <TabsList className="w-full sm:w-fit">
            <TabsTrigger value="text" className="flex-1 sm:flex-none sm:px-4">
              文本
            </TabsTrigger>
            <TabsTrigger value="url" className="flex-1 sm:flex-none sm:px-4">
              网址
            </TabsTrigger>
            <TabsTrigger value="wifi" className="flex-1 sm:flex-none sm:px-4">
              Wi-Fi
            </TabsTrigger>
          </TabsList>

          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-[minmax(0,1fr)_12rem]">
            <div className="flex min-h-44 flex-col">
              <TabsContent value="text" className="mt-0 flex flex-none flex-col gap-2">
                <Textarea
                  value={text}
                  onChange={(event) => {
                    setText(event.target.value);
                  }}
                  onBlur={rememberText}
                  placeholder="输入任意文本，扫码即可看到内容"
                  className="field-sizing-fixed h-44 resize-none"
                />
                <p className="text-xs text-muted-foreground">换行、中文、表情都可以，内容会原样写进二维码</p>
              </TabsContent>

              <TabsContent value="url" className="mt-0 flex flex-none flex-col gap-2">
                <Textarea
                  value={url}
                  onChange={(event) => {
                    setUrl(event.target.value);
                  }}
                  onBlur={rememberUrl}
                  placeholder="https://example.com"
                  className="field-sizing-fixed h-44 resize-none"
                />
                <p className="text-xs text-muted-foreground">支持 http / https、mailto、tel 等任意 URI</p>
              </TabsContent>

              <TabsContent
                value="wifi"
                className="mt-0 flex flex-none flex-col gap-3"
                onBlur={(event) => {
                  // 焦点离开整个 Wi-Fi 表单时再记录，避免填一半就进历史
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                    rememberWifi();
                  }
                }}
              >
                <Input
                  value={ssid}
                  onChange={(event) => {
                    setSsid(event.target.value);
                  }}
                  placeholder="Wi-Fi 名称（SSID）"
                />
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Select
                    items={encryptionOptions}
                    value={encryption}
                    onValueChange={(value) => setEncryption((value ?? "WPA") as WifiEncryption)}
                  >
                    <SelectTrigger className="w-full shrink-0 sm:w-52" aria-label="加密方式">
                      <SelectValue placeholder="加密方式" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {encryptionOptions.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  <InputGroup className="flex-1">
                    <InputGroupInput
                      type={passwordVisible ? "text" : "password"}
                      value={password}
                      onChange={(event) => {
                        setPassword(event.target.value);
                      }}
                      placeholder="Wi-Fi 密码"
                      disabled={encryption === "nopass"}
                    />
                    <InputGroupAddon align="inline-end">
                      <InputGroupButton
                        size="icon-xs"
                        aria-label={passwordVisible ? "隐藏密码" : "显示密码"}
                        title={passwordVisible ? "隐藏密码" : "显示密码"}
                        disabled={encryption === "nopass"}
                        onClick={() => {
                          setPasswordVisible((visible) => !visible);
                        }}
                      >
                        <Icon name={passwordVisible ? "EyeOff" : "Eye"} className="h-3.5 w-3.5" />
                      </InputGroupButton>
                    </InputGroupAddon>
                  </InputGroup>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="wifi-hidden"
                    checked={hidden}
                    onCheckedChange={(checked) => {
                      setHidden(Boolean(checked));
                    }}
                  />
                  <FieldLabel htmlFor="wifi-hidden">隐藏网络</FieldLabel>
                </div>
                <p className="text-xs text-muted-foreground">扫码后手机会直接弹出加入网络，无需手动输入密码</p>
              </TabsContent>
            </div>

            <div className="flex flex-col items-center gap-2 self-start">
              <div className="w-full rounded-lg border p-3">
                <div className="flex min-h-42 items-center justify-center rounded-md bg-white p-2">
                  {payload ? (
                    <QRCodeCanvas value={payload} size={168} level="M" />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                      <Icon name="QrCode" className="size-8" />
                      <span className="text-xs">等待输入</span>
                    </div>
                  )}
                </div>
              </div>
              {payload ? (
                <p
                  className="line-clamp-2 min-h-8 w-full text-center text-xs break-all text-muted-foreground"
                  title={payload}
                >
                  {payload}
                </p>
              ) : (
                <p className="min-h-8 w-full text-center text-xs text-muted-foreground">输入后实时生成</p>
              )}
            </div>
          </div>
        </Tabs>
      </ToolPanel>

      {activeKey === "wifi" ? (
        <div className="w-full">
          <div className="mb-2 flex items-center justify-between gap-3">
            <span className="min-w-0 truncate text-sm text-muted-foreground">
              {`卡片预览 · 导出 PNG ${IMAGE_WIDTH} × ${IMAGE_HEIGHT} px`}
            </span>
            <Button className="shrink-0" onClick={handleSaveImage} disabled={ssid.trim().length === 0}>
              <Icon name="Download" />
              保存图片
            </Button>
          </div>

          <div className="mx-auto w-full max-w-[95mm] rounded-lg border border-slate-300 bg-white p-5 shadow-sm">
            <div className="flex flex-row items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <p className="text-[10px] tracking-[0.2em] text-slate-400 uppercase">Wi-Fi 连接卡</p>
                <p className="mt-1 text-lg leading-tight font-semibold break-all">{ssid.trim() || "未命名网络"}</p>

                <p className="mt-4 text-xs text-slate-400">密码</p>
                <p className="mt-1 font-mono text-xl font-bold tracking-tight break-all">{passwordText}</p>

                <p className="mt-3 text-xs leading-snug text-slate-500">{cardHint}</p>
              </div>

              <div ref={cardRef} className="shrink-0">
                {/* 用高分辨率画布再按 CSS 尺寸显示，导出时缩放更干净 */}
                <QRCodeCanvas
                  value={wifiPayload || DEFAULT_VALUE}
                  size={IMAGE_WIDTH >= 500 ? 288 : 116}
                  level="M"
                  style={{ width: 116, height: 116 }}
                />
              </div>
            </div>

            <p className="mt-4 border-t border-slate-200 pt-2 text-[9px] text-slate-400">扫码或手动输入密码连接</p>
          </div>
        </div>
      ) : null}

      <HistoryPanel
        entries={historyList}
        onPick={applyHistory}
        onRemove={(entry) => {
          setHistory(historyList.filter((item) => item.id !== entry.id));
        }}
        onClear={() => {
          setHistory([]);
        }}
      />
    </ToolPage>
  );
};
