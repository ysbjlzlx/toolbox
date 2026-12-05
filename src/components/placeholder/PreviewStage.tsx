import type { FC, ReactNode } from "react";

/** 预览舞台：棋盘格底纹便于看出透明区域，超尺寸时内部滚动 */
const PreviewStage: FC<{ children: ReactNode }> = ({ children }) => (
  <div
    className="flex h-[320px] items-center justify-center overflow-auto rounded-xl p-6 ring-1 ring-foreground/10"
    style={{
      backgroundImage: "repeating-conic-gradient(from 0deg, var(--muted) 0deg 90deg, var(--background) 90deg 180deg)",
      backgroundSize: "16px 16px",
    }}
  >
    {children}
  </div>
);

export default PreviewStage;
