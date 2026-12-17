import { Tabs, TabsContent, TabsList, TabsTrigger } from "@workspace/ui/components/tabs";
import { useSearchParams } from "react-router";

import { Icon } from "@/components/Icon";
import { ToolPage, ToolPanel } from "@/components/ToolPage";

import { Passphrase } from "./passphrase";
import { Pin } from "./pin";
import { Random } from "./random";

const tabs = [
  { value: "pin", label: "PIN" },
  {
    value: "random",
    label: (
      <span className="inline-flex items-center gap-1.5">
        <Icon name="Shuffle" className="h-3.5 w-3.5" />
        随机
      </span>
    ),
  },
  { value: "phrase", label: "短语密码" },
];

export const Component = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // URL 是 tab 的唯一数据源，刷新与前进后退都能还原
  const tabParam = searchParams?.get("tab") ?? "";
  const activeTabKey = tabs.some((tab) => tab.value === tabParam) ? tabParam : "pin";

  const onTabChange = (key: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("tab", key);
    setSearchParams(params);
  };

  return (
    <ToolPage title="密码生成" description="生成随机密码、PIN 或短语密码">
      <ToolPanel className="gap-0">
        <Tabs value={activeTabKey} onValueChange={onTabChange}>
          <TabsList variant="line" className="h-11 w-full justify-start gap-1 border-b px-3">
            {tabs.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value} className="flex-none px-3">
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="p-4">
            <TabsContent value="pin">
              <Pin />
            </TabsContent>
            <TabsContent value="random">
              <Random />
            </TabsContent>
            <TabsContent value="phrase">
              <Passphrase />
            </TabsContent>
          </div>
        </Tabs>
      </ToolPanel>
    </ToolPage>
  );
};
