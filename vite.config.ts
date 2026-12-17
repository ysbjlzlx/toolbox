import { execSync } from "node:child_process";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import type { Plugin } from "vite";
import type { VitePWAOptions } from "vite-plugin-pwa";
import { VitePWA } from "vite-plugin-pwa";

/** 读取构建时的 Git 信息；浅克隆或非 Git 环境拿不到时回退到 CI 环境变量 */
const readGit = (command: string) => {
  try {
    return execSync(command, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return "";
  }
};

const readBuildInfo = () => {
  const headBranch = readGit("git rev-parse --abbrev-ref HEAD");
  const ciCommit = process.env.WORKERS_CI_COMMIT_SHA || process.env.CF_PAGES_COMMIT_SHA || process.env.GITHUB_SHA || "";
  return {
    branch:
      process.env.WORKERS_CI_BRANCH ||
      process.env.CF_PAGES_BRANCH ||
      (headBranch && headBranch !== "HEAD" ? headBranch : "") ||
      process.env.GITHUB_REF_NAME ||
      "unknown",
    tag: readGit("git describe --tags --exact-match HEAD"),
    commit: (ciCommit || readGit("git rev-parse HEAD")).slice(0, 7),
  };
};

const buildInfo = readBuildInfo();

/** 开发服务器在每次请求时实时读取 Git 信息，避免提交后仍显示旧的 tag */
const buildInfoPlugin = (): Plugin => ({
  name: "build-info",
  configureServer(server) {
    server.middlewares.use("/__build-info", (_request, response) => {
      response.setHeader("Content-Type", "application/json");
      response.setHeader("Cache-Control", "no-store");
      response.end(JSON.stringify(readBuildInfo()));
    });
  },
});

const pwaOptions: Partial<VitePWAOptions> = {
  // 由插件注入注册脚本，发现新版本即自动接管并刷新
  injectRegister: "auto",
  // 自动更新：新 SW 安装后立即 skipWaiting + clientsClaim 接管页面。
  // 曾试过 prompt 弹窗确认，但旧页面在新部署后拉不到旧 chunk 会触发整页重载兜底，
  // 弹窗来不及点就被刷掉，无法稳定实现「点了才刷新」，故回到自动更新。
  registerType: "autoUpdate",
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
    // autoUpdate 模式下插件会自动注入 skipWaiting + clientsClaim，这里不再手动声明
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
  define: {
    __BUILD_BRANCH__: JSON.stringify(buildInfo.branch),
    __BUILD_TAG__: JSON.stringify(buildInfo.tag),
    __BUILD_COMMIT__: JSON.stringify(buildInfo.commit),
  },
  plugins: [tailwindcss(), react(), VitePWA(pwaOptions), buildInfoPlugin()],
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
