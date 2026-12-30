import { Tabs, TabsList, TabsTrigger } from "@workspace/ui/components/tabs";
import { useSearchParams } from "react-router";

import { ToolPage } from "@/components/ToolPage";

import { CodecBase } from "./base";
import { CodecHash } from "./hash";

const tabs = [
  { value: "base", label: "Base-X 编解码" },
  { value: "hash", label: "Hashing 摘要" },
];

export const Component = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const tabParam = searchParams?.get("tab") ?? "";
  const activeTab = tabs.some((tab) => tab.value === tabParam) ? tabParam : "base";

  const onTabChange = (key: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("tab", key);
    setSearchParams(params, { replace: true });
  };

  return (
    <ToolPage
      title="Base-X 与 Hash"
      description="Base16 / 32 / 36 / 58 / 64 编解码，以及 MD5 / SHA1 / SHA256 / SHA512 摘要计算"
    >
      <Tabs value={activeTab} onValueChange={onTabChange}>
        <TabsList className="w-full sm:w-fit">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} className="flex-1 sm:flex-none sm:px-4">
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {activeTab === "base" ? <CodecBase /> : <CodecHash />}
      </Tabs>
    </ToolPage>
  );
};
