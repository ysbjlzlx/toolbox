import { Navigate } from "react-router";
import type { RouteObject } from "react-router";

import { lazyPage } from "@/components/LazyPage";
import Loading from "@/components/Loading";
import NotFound from "@/components/NotFound";
import RouteError from "@/components/RouteError";
import NextLayout from "@/layouts/next-layout";

export const routes: RouteObject[] = [
  {
    path: "/",
    HydrateFallback: Loading,
    errorElement: <RouteError />,
    children: [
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
    errorElement: <RouteError />,
    children: [
      {
        index: true,
        element: <Navigate to="/json" replace />,
      },
      {
        path: "codec",
        Component: lazyPage(() => import("@/pages/codec/index.tsx")),
      },
      {
        path: "base64",
        element: <Navigate to="/codec?tab=base" replace />,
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
        path: "diff",
        Component: lazyPage(() => import("@/pages/diff/page.tsx")),
      },
      {
        path: "editor",
        Component: lazyPage(() => import("@/pages/editor/index.tsx")),
      },
      {
        path: "editorcn",
        element: <Navigate to="/editor?tab=editorcn" replace />,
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
            index: true,
            Component: lazyPage(() => import("@/pages/generator/index.tsx")),
          },
          {
            path: "id",
            element: <Navigate to="/generator?tab=id" replace />,
          },
        ],
      },
      {
        path: "hash",
        element: <Navigate to="/codec?tab=hash" replace />,
      },
      {
        path: "json",
        children: [
          {
            index: true,
            Component: lazyPage(() => import("@/pages/json/page.tsx")),
          },
          {
            path: "excel",
            element: <Navigate to="/code/conversion?tab=to-excel" replace />,
          },
        ],
      },
      {
        path: "markdown",
        children: [
          { path: "mdx-editor", element: <Navigate to="/editor?tab=mdx" replace /> },
          { path: "milkdown", element: <Navigate to="/editor?tab=milkdown" replace /> },
        ],
      },
      {
        path: "password",
        element: <Navigate to="/generator?tab=random" replace />,
      },
      {
        path: "timestamp",
        Component: lazyPage(() => import("@/pages/timestamp/page.tsx")),
      },
      {
        path: "tiptap",
        element: <Navigate to="/editor?tab=tiptap" replace />,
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
        path: "transform",
        Component: lazyPage(() => import("@/pages/transform")),
      },
      {
        path: "price-compare",
        Component: lazyPage(() => import("@/pages/price-compare")),
      },
      {
        path: "aa-split",
        Component: lazyPage(() => import("@/pages/aa-split")),
      },
    ],
  },
  {
    path: "*",
    HydrateFallback: Loading,
    element: <NotFound />,
  },
];
