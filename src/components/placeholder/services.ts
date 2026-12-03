import type { PlaceholderConfig } from "./index";
import { stripHash } from "./util";

export interface ImageService {
  key: string;
  label: string;
  /** 窄屏切换按钮上用的短名 */
  shortLabel: string;
  homepage: string;
  buildUrl: (config: PlaceholderConfig) => string;
  /** 当前配置下的额外提示，比如服务不支持所选格式 */
  note?: (config: PlaceholderConfig) => string | undefined;
}

const buildTextQuery = (text: string): string => (text ? `text=${encodeURIComponent(text)}` : "");

/** via.placeholder.com：后缀必须紧跟在颜色后面、问号之前 */
const placeholderCom: ImageService = {
  key: "via-placeholder",
  label: "via.placeholder.com",
  shortLabel: "placeholder",
  homepage: "https://via.placeholder.com",
  buildUrl: ({ width, height, bgColor, textColor, suffix, text }) => {
    const base = `https://via.placeholder.com/${width}x${height}/${stripHash(bgColor)}/${stripHash(textColor)}${suffix}`;
    const query = buildTextQuery(text);
    return query ? `${base}?${query}` : base;
  },
};

/** dummyimage.com：参数用 & 连接，且不支持 SVG */
const dummyImageCom: ImageService = {
  key: "dummyimage",
  label: "dummyimage.com",
  shortLabel: "dummyimage",
  homepage: "https://dummyimage.com",
  buildUrl: ({ width, height, bgColor, textColor, suffix, text }) => {
    const format = suffix === ".svg" ? ".png" : suffix;
    const base = `https://dummyimage.com/${width}x${height}/${stripHash(bgColor)}/${stripHash(textColor)}${format}`;
    const query = buildTextQuery(text);
    return query ? `${base}&${query}` : base;
  },
  note: (config) => (config.suffix === ".svg" ? "该服务不支持 SVG，已按 PNG 生成" : undefined),
};

const imageServices: ImageService[] = [placeholderCom, dummyImageCom];

export { imageServices };
