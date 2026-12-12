import { Button } from "@workspace/ui/components/button";
import { Card, CardContent } from "@workspace/ui/components/card";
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

import { Icon } from "@/components/Icon";
import PageContainer from "@/components/PageContainer";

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

  return (
    <PageContainer>
      <Card>
        <CardContent>
          <Tabs
            value={activeKey}
            onValueChange={(value) => {
              setStoredTabKey(isQrcodeTab(value) ? value : "text");
            }}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
              <div className="sm:col-span-3">
                <TabsList className="w-full">
                  <TabsTrigger value="text" className="flex-1">
                    文本
                  </TabsTrigger>
                  <TabsTrigger value="url" className="flex-1">
                    网址
                  </TabsTrigger>
                  <TabsTrigger value="wifi" className="flex-1">
                    Wi-Fi
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="text" className="pt-3">
                  <Textarea
                    value={text}
                    onChange={(event) => {
                      setText(event.target.value);
                    }}
                    placeholder="输入任意文本，扫码即可看到内容"
                    className="min-h-44"
                  />
                </TabsContent>

                <TabsContent value="url" className="pt-3">
                  <Input
                    value={url}
                    onChange={(event) => {
                      setUrl(event.target.value);
                    }}
                    placeholder="https://example.com"
                  />
                </TabsContent>

                <TabsContent value="wifi" className="flex flex-col gap-3 pt-3">
                  <Input
                    value={ssid}
                    onChange={(event) => {
                      setSsid(event.target.value);
                    }}
                    placeholder="Wi-Fi 名称（SSID）"
                  />
                  <div className="flex gap-3">
                    <Select
                      items={encryptionOptions}
                      value={encryption}
                      onValueChange={(value) => setEncryption((value ?? "WPA") as WifiEncryption)}
                    >
                      <SelectTrigger className="w-52 shrink-0" aria-label="加密方式">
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
                </TabsContent>
              </div>

              <div className="flex flex-col items-center gap-2 sm:col-span-1">
                <div className="rounded-lg bg-white p-2">
                  <QRCodeCanvas value={payload || DEFAULT_VALUE} size={176} level="M" />
                </div>
                <p className="w-full text-xs break-all text-muted-foreground" title={payload}>
                  {payload || "内容为空，当前使用默认地址"}
                </p>
              </div>
            </div>
          </Tabs>
        </CardContent>
      </Card>

      {activeKey === "wifi" ? (
        <div className="mx-auto mt-4 w-full max-w-screen-lg">
          <div className="mb-2 flex items-center justify-between gap-3">
            <span className="min-w-0 truncate text-sm text-muted-foreground">
              {`卡片预览 · 导出 PNG ${IMAGE_WIDTH} × ${IMAGE_HEIGHT} px`}
            </span>
            <Button onClick={handleSaveImage} disabled={ssid.trim().length === 0}>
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
                <p className="mt-0.5 font-mono text-xl font-bold tracking-tight break-all">{passwordText}</p>

                <p className="mt-3 text-[11px] leading-snug text-slate-500">{cardHint}</p>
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
    </PageContainer>
  );
};
