import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import PwaUpdatePrompt from "@/components/PwaUpdatePrompt.tsx";
import { TooltipProvider } from "@/components/ui/tooltip";
import { routes } from "@/routes.tsx";
import "@/i18n";

import "./globals.css";

// 部署后旧页面会去拉已经下线的 chunk，整页重载一次就能换成新版本；
// 10 秒内重复失败就不再刷，免得死循环，交给路由的错误页
const RELOAD_KEY = "chunk-reload-at";
window.addEventListener("vite:preloadError", (event) => {
  const last = Number(window.sessionStorage.getItem(RELOAD_KEY) ?? 0);
  if (Date.now() - last < 10_000) {
    return;
  }
  window.sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  event.preventDefault();
  window.location.reload();
});

const router = createBrowserRouter(routes);

createRoot(document.getElementById("root") as HTMLElement).render(
  <StrictMode>
    <TooltipProvider>
      <RouterProvider router={router} />
      <PwaUpdatePrompt />
    </TooltipProvider>
  </StrictMode>,
);
