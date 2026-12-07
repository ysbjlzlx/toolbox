import type { FC } from "react";
import { useState } from "react";
import { useRegisterSW } from "virtual:pwa-register/react";

import { Button } from "@/components/ui/button";

/** 新版本就绪时的提示条：用户点了才刷新，避免正编辑着东西被换掉 */
export const PwaUpdatePrompt: FC = () => {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    immediate: true,
    onRegisteredSW(_url, registration) {
      // 定时问一下有没有新版本，标签页挂太久也能收到提醒
      if (!registration) {
        return;
      }
      window.setInterval(
        () => {
          registration.update();
        },
        60 * 60 * 1000,
      );
    },
  });

  const [updating, setUpdating] = useState(false);

  if (!needRefresh) {
    return null;
  }

  // prompt 模式下插件只负责发 SKIP_WAITING，重载要靠这里的 controllerchange；再挂个兜底定时，
  // 免得某些浏览器上事件没等到就一直卡在「更新中…」
  const applyUpdate = () => {
    if (updating) {
      return;
    }
    setUpdating(true);
    let reloaded = false;
    const reload = () => {
      if (reloaded) {
        return;
      }
      reloaded = true;
      window.location.reload();
    };
    navigator.serviceWorker?.addEventListener("controllerchange", reload, { once: true });
    window.setTimeout(reload, 3000);
    void updateServiceWorker(true);
  };

  return (
    <output className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-md items-center justify-between gap-3 rounded-lg border border-border bg-background px-3 py-2 text-xs shadow-lg md:inset-x-auto md:left-1/2 md:-translate-x-1/2">
      <span className="min-w-0 text-muted-foreground">有新版本，更新后页面会重新加载</span>
      <span className="flex shrink-0 items-center gap-1.5">
        <Button variant="ghost" size="sm" onClick={() => setNeedRefresh(false)}>
          稍后
        </Button>
        <Button size="sm" disabled={updating} onClick={applyUpdate}>
          {updating ? "更新中…" : "立即更新"}
        </Button>
      </span>
    </output>
  );
};

export default PwaUpdatePrompt;
