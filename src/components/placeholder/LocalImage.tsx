import { App, Button } from "antd";
import type { FC } from "react";
import { useCallback, useMemo } from "react";

import type { PlaceholderConfig, PlaceholderSuffix } from "./index";
import { escapeXml, sanitizeFilename } from "./util";

const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif";

const MIME: Record<PlaceholderSuffix, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
};

const buildSvg = ({ width, height, bgColor, textColor, text }: PlaceholderConfig): string =>
  [
    `<svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img">`,
    `<rect x="0" y="0" width="${width}" height="${height}" fill="${bgColor}"/>`,
    `<text x="${width / 2}" y="${height / 2}" fill="${textColor}" font-size="24" font-family="${FONT_STACK}" text-anchor="middle" dominant-baseline="middle">${escapeXml(text)}</text>`,
    "</svg>",
  ].join("");

/** 用 canvas 把 SVG 栅格化成位图，替代 d3-svg-to-png */
const rasterize = (svg: string, width: number, height: number, mime: string, background: string) =>
  new Promise<Blob>((resolve, reject) => {
    const objectUrl = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
    const image = new Image();

    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;

      const context = canvas.getContext("2d");
      if (!context) {
        URL.revokeObjectURL(objectUrl);
        reject(new Error("当前浏览器不支持 canvas 导出"));
        return;
      }

      // JPEG 没有透明通道，先用背景色铺底
      if (mime === "image/jpeg") {
        context.fillStyle = background;
        context.fillRect(0, 0, width, height);
      }
      context.drawImage(image, 0, 0, width, height);
      URL.revokeObjectURL(objectUrl);

      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error("导出失败"))),
        mime,
        mime === "image/jpeg" ? 0.92 : 1,
      );
    };

    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("SVG 渲染失败"));
    };

    image.src = objectUrl;
  });

const saveBlob = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};

const LocalImage: FC<PlaceholderConfig> = ({ width, height, suffix, bgColor, textColor, text }) => {
  const { message } = App.useApp();

  const svg = useMemo(
    () => buildSvg({ width, height, suffix, bgColor, textColor, text }),
    [width, height, suffix, bgColor, textColor, text],
  );

  const previewSrc = useMemo(() => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`, [svg]);

  const onDownload = useCallback(async () => {
    const filename = `${sanitizeFilename(text || "placeholder")}-${width}x${height}${suffix}`;
    try {
      if (suffix === ".svg") {
        saveBlob(new Blob([svg], { type: MIME[".svg"] }), filename);
      } else {
        const blob = await rasterize(svg, width, height, MIME[suffix], bgColor);
        saveBlob(blob, filename);
      }
      message.success(`已导出 ${filename}`);
    } catch (error) {
      message.error(error instanceof Error ? error.message : "导出失败");
    }
  }, [bgColor, height, message, suffix, svg, text, width]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex min-h-40 items-center justify-center rounded-lg border border-dashed p-4">
        <img src={previewSrc} alt={text || "placeholder"} className="max-h-[360px] max-w-full object-contain" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground">
          实际尺寸 {width} × {height}
        </span>
        <Button type="primary" onClick={onDownload}>
          下载 {suffix.replace(".", "").toUpperCase()}
        </Button>
      </div>
    </div>
  );
};

export default LocalImage;
