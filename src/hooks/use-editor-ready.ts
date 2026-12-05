import { useCallback, useState } from "react";

/**
 * 编辑器「真正可看」的时机控制。
 * Monaco 的 onMount 早于首帧内容绘制，直接显示会看到一闪而过的深色空面板，
 * 因此延后两帧再置为就绪，配合外层淡入掩盖这段空窗。
 */
export const useEditorReady = () => {
  const [ready, setReady] = useState(false);

  const markReady = useCallback(() => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setReady(true));
    });
  }, []);

  return { ready, markReady };
};
