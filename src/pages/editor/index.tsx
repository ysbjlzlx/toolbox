import { Tabs, TabsContent, TabsList, TabsTrigger } from "@workspace/ui/components/tabs";
import { lazy, Suspense } from "react";
import { useSearchParams } from "react-router";

import { ToolPage } from "@/components/ToolPage";

const demos = [
  { value: "tiptap", label: "Tiptap", component: lazy(() => import("./tiptap")) },
  { value: "editorcn", label: "editorcn", component: lazy(() => import("./editorcn")) },
  { value: "mdx", label: "MDX Editor", component: lazy(() => import("./mdx")) },
  { value: "milkdown", label: "Milkdown", component: lazy(() => import("./milkdown")) },
];

const loading = (
  <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">编辑器加载中…</div>
);

export const Component = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const tabParam = searchParams?.get("tab") ?? "";
  const activeTab = demos.some((demo) => demo.value === tabParam) ? tabParam : "tiptap";

  const onTabChange = (key: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("tab", key);
    setSearchParams(params, { replace: true });
  };

  return (
    <ToolPage
      size="wide"
      fill
      title="编辑器"
      description="Tiptap、editorcn、MDX Editor 与 Milkdown 四种编辑器，按需切换"
    >
      <Tabs value={activeTab} onValueChange={onTabChange} className="flex min-h-0 flex-1 flex-col gap-3">
        <TabsList className="w-full shrink-0 sm:w-fit">
          {demos.map((demo) => (
            <TabsTrigger key={demo.value} value={demo.value} className="flex-1 sm:flex-none sm:px-4">
              {demo.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {demos.map((demo) => {
          const Demo = demo.component;
          return (
            <TabsContent key={demo.value} value={demo.value} className="flex min-h-0 flex-1 flex-col">
              {activeTab === demo.value ? (
                <Suspense fallback={loading}>
                  <Demo />
                </Suspense>
              ) : null}
            </TabsContent>
          );
        })}
      </Tabs>
    </ToolPage>
  );
};
