import type { RouteObject } from "react-router";

import { lazyPage } from "@/components/LazyPage";
import Loading from "@/components/Loading";
import NotFound from "@/components/NotFound";
import NextLayout from "@/layouts/next-layout";
import IndexPage from "@/pages/page.tsx";

export const routes: RouteObject[] = [
  {
    path: "/",
    HydrateFallback: Loading,
    children: [
      {
        index: true,
        Component: IndexPage,
      },
      {
        path: "playground",
        Component: lazyPage(() => import("@/pages/playground/index.tsx")),
      },
    ],
  },
  {
    path: "/",
    element: <NextLayout />,
    HydrateFallback: Loading,
    children: [
      {
        path: "base64",
        Component: lazyPage(() => import("@/pages/base64/page.tsx")),
      },
      {
        path: "code",
        children: [
          {
            path: "conversion",
            Component: lazyPage(() => import("@/pages/code/conversion")),
          },
          {
            path: "formatter",
            Component: lazyPage(() => import("@/pages/code/formatter")),
          },
        ],
      },
      {
        path: "editorcn",
        Component: lazyPage(() => import("@/pages/editorcn/page.tsx")),
      },
      {
        path: "image",
        children: [
          {
            path: "placeholder",
            Component: lazyPage(() => import("@/pages/image/placeholder/page.tsx")),
          },
          {
            path: "qrcode",
            Component: lazyPage(() => import("@/pages/image/qrcode/page.tsx")),
          },
        ],
      },
      {
        path: "string",
        children: [{ index: true, Component: lazyPage(() => import("@/pages/string/index.tsx")) }],
      },
      {
        path: "generator",
        children: [
          {
            path: "id",
            Component: lazyPage(() => import("@/pages/generator/id/page.tsx")),
          },
        ],
      },
      {
        path: "hash",
        Component: lazyPage(() => import("@/pages/hash/page.tsx")),
      },
      {
        path: "json",
        children: [
          {
            index: true,
            Component: lazyPage(() => import("@/pages/json/json-editor")),
          },
          {
            path: "formatter",
            Component: lazyPage(() => import("@/pages/json/json-formatter")),
          },
          {
            path: "json-editor",
            Component: lazyPage(() => import("@/pages/json/json-editor")),
          },
          {
            path: "json-diff",
            Component: lazyPage(() => import("@/pages/json/json-diff/index.tsx")),
          },
          {
            path: "excel",
            Component: lazyPage(() => import("@/pages/json/excel/page.tsx")),
          },
        ],
      },
      {
        path: "markdown",
        children: [
          {
            path: "mdx-editor",
            Component: lazyPage(() => import("@/pages/markdown/mdx-editor")),
          },
          { path: "milkdown", Component: lazyPage(() => import("@/pages/markdown/milkdown")) },
        ],
      },
      {
        path: "password",
        Component: lazyPage(() => import("@/pages/password")),
      },
      {
        path: "timestamp",
        Component: lazyPage(() => import("@/pages/timestamp/page.tsx")),
      },
      {
        path: "tiptap",
        Component: lazyPage(() => import("@/pages/tiptap/page.tsx")),
      },
      {
        path: "totp",
        Component: lazyPage(() => import("@/pages/totp/page.tsx")),
      },
      {
        path: "url",
        Component: lazyPage(() => import("@/pages/url/page.tsx")),
      },
      {
        path: "writer",
        children: [{ index: true, Component: lazyPage(() => import("@/pages/writer/page.tsx")) }],
      },
      {
        path: "transform",
        Component: lazyPage(() => import("@/pages/transform")),
      },
    ],
  },
  {
    path: "*",
    HydrateFallback: Loading,
    element: <NotFound />,
  },
];
