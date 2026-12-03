import type { PlaceholderConfig, PlaceholderSuffix } from "./index";

const MIN_SIZE = 1;
const MAX_SIZE = 4096;

const defaultConfig = (): PlaceholderConfig => {
  return {
    width: 480,
    height: 320,
    suffix: ".png",
    bgColor: "#053345",
    textColor: "#99a1af",
    text: "Placeholder",
  };
};

/** 把输入框字符串转成合法尺寸，空值 / 非数字 / 越界一律回退到 fallback */
const clampSize = (raw: string, fallback: number): number => {
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed)) {
    return fallback;
  }
  return Math.min(Math.max(parsed, MIN_SIZE), MAX_SIZE);
};

/** 输入是否能直接使用（不会触发回退或截断） */
const isValidSize = (raw: string): boolean => {
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed >= MIN_SIZE && parsed <= MAX_SIZE;
};

const normalizeSuffix = (raw: string | null | undefined): PlaceholderSuffix => {
  if (raw === ".jpg") {
    return ".jpg";
  }
  if (raw === ".svg") {
    return ".svg";
  }
  return ".png";
};

/** 远程服务需要不带 # 的十六进制色值 */
const stripHash = (color: string): string => color.replace("#", "");

/** 文本要写进 SVG 节点，先转义 */
const escapeXml = (text: string): string => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** 文件名里不能出现的字符统一替换 */
const sanitizeFilename = (name: string): string => name.replace(/[\\/:*?"<>|]/g, "_");

export {
  clampSize,
  defaultConfig,
  escapeXml,
  isValidSize,
  MAX_SIZE,
  MIN_SIZE,
  normalizeSuffix,
  sanitizeFilename,
  stripHash,
};
