export type PlaceholderSuffix = ".jpg" | ".png" | ".svg";

export interface PlaceholderConfig {
  width: number;
  height: number;
  suffix: PlaceholderSuffix;
  bgColor: string;
  textColor: string;
  text: string;
}
