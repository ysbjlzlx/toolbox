import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import type { VitePWAOptions } from "vite-plugin-pwa";
import { VitePWA } from "vite-plugin-pwa";

const pwaOptions: Partial<VitePWAOptions> = {
  // 注册交给页面里的 useRegisterSW，避免插件再注入一份注册脚本
  injectRegister: null,
  // 有新版本时交给页面弹提示，用户点了才刷新；autoUpdate 会直接接管并让旧页面拉不到 chunk
  registerType: "prompt",
  includeAssets: ["logo.png", "logo.svg", "favicon.ico"],
  manifest: {
    name: "Toolbox",
    short_name: "Toolbox",
    description: "格式化、编解码、换算、比价、AA 分摊等常用小工具",
    lang: "zh-CN",
    start_url: ".",
    scope: "/",
    display: "standalone",
    theme_color: "#ffffff",
    background_color: "#ffffff",
    icons: [
      {
        src: "favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
      },
      {
        src: "icons/icon-x48.png",
        type: "image/png",
        sizes: "48x48",
      },
      {
        src: "icons/icon-x72.png",
        type: "image/png",
        sizes: "72x72",
      },
      {
        src: "icons/icon-x96.png",
        type: "image/png",
        sizes: "96x96",
      },
      {
        src: "icons/icon-x128.png",
        type: "image/png",
        sizes: "128x128",
      },
      {
        src: "icons/icon-x192.png",
        type: "image/png",
        sizes: "192x192",
        purpose: "any maskable",
      },
      {
        src: "icons/icon-x384.png",
        type: "image/png",
        sizes: "384x384",
      },
      {
        src: "icons/icon-x512.png",
        type: "image/png",
        sizes: "512x512",
        purpose: "any maskable",
      },
    ],
  },
  workbox: {
    // prompt 模式下必须自己声明：新 SW 激活后接管页面，才会触发 controllerchange，
    // 页面的 useRegisterSW 也据此重载；不写的话点「立即更新」会没有任何反应
    skipWaiting: false,
    clientsClaim: true,
    // 预缓存里最大的单个文件不到 1 MB，卡在 3 MB 能及早发现意外混进来的大包
    maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
    // Monaco 主包与各语言 worker 体积很大且只在两个编辑器页面用到，不进预缓存，
    // 首次访问时按需下载并写入运行时缓存，避免安装 service worker 就拉十几 MB
    globIgnores: ["**/assets/editor.api-*.js", "**/assets/monaco-*.js", "**/assets/workers-*.js", "**/*.worker-*.js"],
    runtimeCaching: [
      {
        urlPattern: /\/assets\/(?:editor\.api|monaco|workers)-[\w-]+\.js$/,
        handler: "CacheFirst",
        options: {
          cacheName: "monaco-runtime",
          expiration: { maxEntries: 16, maxAgeSeconds: 60 * 60 * 24 * 365 },
          cacheableResponse: { statuses: [0, 200] },
        },
      },
      {
        urlPattern: /\/assets\/[\w-]+\.worker-[\w-]+\.js$/,
        handler: "CacheFirst",
        options: {
          cacheName: "monaco-worker-runtime",
          expiration: { maxEntries: 16, maxAgeSeconds: 60 * 60 * 24 * 365 },
          cacheableResponse: { statuses: [0, 200] },
        },
      },
    ],
  },
};
export default defineConfig({
  plugins: [tailwindcss(), react(), VitePWA(pwaOptions)],
  legacy: {
    inconsistentCjsInterop: true,
  },
  build: {
    sourcemap: false,
    rolldownOptions: {
      output: {
        // https://rolldown.rs/in-depth/manual-code-splitting
        codeSplitting: {
          groups: [
            {
              // 显式固定框架层，避免被下面的编辑器组吞并后反向拽进入口
              test: /node_modules\/(react|react-dom|scheduler|react-router|react-router-dom)\//,
              name: "vendor",
            },
          ],
        },
      },
    },
  },
  server: {
    host: true,
  },
  resolve: {
    tsconfigPaths: true,
  },
});
