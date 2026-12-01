import { Button, Card, Checkbox, Input, QRCode, Select, Tabs, Typography } from "antd";
import type { FC } from "react";
import { useCallback, useMemo, useRef, useState } from "react";

import { Icon } from "@/components/ui/Icon.tsx";

/** 内容为空时展示的默认二维码 */
const DEFAULT_VALUE = "toolbox.fanfou.dev";

/** 导出图片尺寸 */
const IMAGE_WIDTH = 1200;
const IMAGE_HEIGHT = 760;

const FONT_STACK = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif';

type WifiEncryption = "WPA" | "WEP" | "nopass";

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

  const padding = 72;

  // 背景 + 边框
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, IMAGE_WIDTH, IMAGE_HEIGHT);
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, IMAGE_WIDTH - 2, IMAGE_HEIGHT - 2);

  // 二维码：放大绘制时关闭平滑，保持边缘锐利
  const qrSize = 380;

  if (qrCanvas) {
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(qrCanvas, IMAGE_WIDTH - padding - qrSize, padding, qrSize, qrSize);
    ctx.imageSmoothingEnabled = true;
  }

  const textWidth = IMAGE_WIDTH - padding * 2 - qrSize - 48;

  ctx.textBaseline = "top";
  ctx.textAlign = "left";

  // 标题
  ctx.fillStyle = "#94a3b8";
  ctx.font = `500 22px ${FONT_STACK}`;
  ctx.fillText("WIFI 连接卡", padding, padding);

  // SSID
  ctx.fillStyle = "#0f172a";
  ctx.font = `700 52px ${FONT_STACK}`;
  ctx.fillText(fitText(ctx, ssid, textWidth), padding, padding + 48);

  // 密码标签
  ctx.fillStyle = "#94a3b8";
  ctx.font = `500 22px ${FONT_STACK}`;
  ctx.fillText("密码", padding, padding + 140);

  // 密码
  ctx.fillStyle = "#0f172a";
  ctx.font = '700 64px "SF Mono", "JetBrains Mono", Menlo, Consolas, monospace';
  ctx.fillText(fitText(ctx, passwordText, textWidth), padding, padding + 178);

  // 提示
  ctx.fillStyle = "#64748b";
  ctx.font = `400 22px ${FONT_STACK}`;
  ctx.fillText(fitText(ctx, hint, textWidth), padding, padding + 280);

  // 底部分隔线 + 说明
  const footerY = IMAGE_HEIGHT - padding - 48;

  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padding, footerY);
  ctx.lineTo(IMAGE_WIDTH - padding, footerY);
  ctx.stroke();

  ctx.fillStyle = "#94a3b8";
  ctx.font = `400 18px ${FONT_STACK}`;
  ctx.fillText("扫码或手动输入密码连接", padding, footerY + 16);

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
  const [activeKey, setActiveKey] = useState<string>("text");

  const [text, setText] = useState<string>("");
  const [url, setUrl] = useState<string>("");
  const [ssid, setSsid] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [encryption, setEncryption] = useState<WifiEncryption>("WPA");
  const [hidden, setHidden] = useState<boolean>(false);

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

  const tabItems = [
    {
      key: "text",
      label: "文本",
      children: (
        <Input.TextArea
          value={text}
          onChange={(event) => {
            setText(event.target.value);
          }}
          placeholder="输入任意文本，扫码即可看到内容"
          autoSize={{ minRows: 7, maxRows: 7 }}
        />
      ),
    },
    {
      key: "url",
      label: "网址",
      children: (
        <Input
          value={url}
          onChange={(event) => {
            setUrl(event.target.value);
          }}
          placeholder="https://example.com"
          allowClear
        />
      ),
    },
    {
      key: "wifi",
      label: "Wi-Fi",
      children: (
        <div className="flex flex-col gap-3">
          <Input
            value={ssid}
            onChange={(event) => {
              setSsid(event.target.value);
            }}
            placeholder="Wi-Fi 名称（SSID）"
            allowClear
          />
          <div className="flex gap-3">
            <Select value={encryption} options={encryptionOptions} onChange={setEncryption} className="w-52 shrink-0" />
            <Input.Password
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
              }}
              placeholder="Wi-Fi 密码"
              disabled={encryption === "nopass"}
            />
          </div>
          <Checkbox
            checked={hidden}
            onChange={(event) => {
              setHidden(event.target.checked);
            }}
          >
            隐藏网络
          </Checkbox>
        </div>
      ),
    },
  ];

  return (
    <div className="px-4 pt-4 pb-8">
      <Card className="mx-auto max-w-screen-lg">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          <div className="sm:col-span-3">
            <Tabs activeKey={activeKey} items={tabItems} onChange={setActiveKey} />
          </div>
          <div className="flex flex-col items-center gap-2 sm:col-span-1">
            <QRCode value={payload || DEFAULT_VALUE} className="h-full w-full" />
            <Typography.Text type="secondary" className="w-full text-xs break-all" ellipsis={{ tooltip: payload }}>
              {payload || "内容为空，当前使用默认地址"}
            </Typography.Text>
          </div>
        </div>
      </Card>

      {activeKey === "wifi" ? (
        <div className="mx-auto mt-4 max-w-screen-lg">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm text-slate-500">卡片预览 · 导出 PNG 1200 × 760</span>
            <Button
              icon={<Icon name="Download" />}
              onClick={handleSaveImage}
              disabled={ssid.trim().length === 0}
              type="primary"
            >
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

              <div ref={cardRef}>
                <QRCode value={wifiPayload || DEFAULT_VALUE} size={116} bordered={false} errorLevel="M" />
              </div>
            </div>

            <p className="mt-4 border-t border-slate-200 pt-2 text-[9px] text-slate-400">扫码或手动输入密码连接</p>
          </div>
        </div>
      ) : null}
    </div>
  );
};
