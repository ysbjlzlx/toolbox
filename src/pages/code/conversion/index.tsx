import { Tabs, TabsList, TabsTrigger } from "@workspace/ui/components/tabs";
import { useSearchParams } from "react-router";

import { ToolPage } from "@/components/ToolPage";

import { ExcelConverter } from "./excel";
import { FormatsConverter } from "./formats";

const tabs = [
  { value: "formats", label: "JSON / YAML / XML" },
  { value: "to-excel", label: "JSON → Excel" },
  { value: "to-json", label: "Excel → JSON" },
];

export const Component = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const tabParam = searchParams?.get("tab") ?? "";
  const activeTab = tabs.some((tab) => tab.value === tabParam) ? tabParam : "formats";

  const onTabChange = (key: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("tab", key);
    setSearchParams(params, { replace: true });
  };

  return (
    <ToolPage size="wide" fill title="JSON 格式转换" description="JSON、YAML、XML 与 Excel 双向转换">
      <Tabs value={activeTab} onValueChange={onTabChange} className="flex min-h-0 flex-1 flex-col gap-3">
        <TabsList className="w-full shrink-0 sm:w-fit">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} className="flex-1 sm:flex-none sm:px-4">
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {activeTab === "formats" ? (
          <FormatsConverter />
        ) : (
          <ExcelConverter mode={activeTab === "to-json" ? "to-json" : "to-excel"} />
        )}
      </Tabs>
    </ToolPage>
  );
};
