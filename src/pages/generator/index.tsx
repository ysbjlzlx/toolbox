import { Tabs, TabsList, TabsTrigger } from "@workspace/ui/components/tabs";
import { useSearchParams } from "react-router";

import { ToolPage, ToolPanel } from "@/components/ToolPage";

import { IdGenerator } from "./id";
import { Passphrase } from "./password/passphrase";
import { Random } from "./password/random";

const tabs = [
  { value: "id", label: "ID 生成" },
  { value: "random", label: "随机密码" },
  { value: "phrase", label: "短语密码" },
];

export const Component = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // 兼容旧版 /generator?tab=password&pwtab=xxx 的嵌套标签参数
  const tabParam = searchParams?.get("tab") ?? "";
  const pwTabParam = searchParams?.get("pwtab") ?? "";
  const activeTab =
    tabParam === "password"
      ? pwTabParam === "phrase"
        ? "phrase"
        : "random"
      : tabs.some((tab) => tab.value === tabParam)
        ? tabParam
        : "id";

  const onTabChange = (key: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("tab", key);
    params.delete("pwtab");
    setSearchParams(params, { replace: true });
  };

  return (
    <ToolPage title="ID 与密码" description="生成 Cuid2、NanoID、UUID，或随机密码、短语密码">
      <Tabs value={activeTab} onValueChange={onTabChange} className="gap-4">
        <TabsList className="w-full sm:w-fit">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} className="flex-1 sm:flex-none sm:px-4">
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <ToolPanel>
          {activeTab === "id" ? <IdGenerator /> : activeTab === "random" ? <Random /> : <Passphrase />}
        </ToolPanel>
      </Tabs>
    </ToolPage>
  );
};
