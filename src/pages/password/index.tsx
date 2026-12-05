import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";

import PageContainer from "@/components/PageContainer";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/Icon.tsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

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
  const [activeTabKey, setActiveTabKey] = useState<string>("pin");
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const tab = searchParams?.get("tab");
    if (tab && tab.length > 0) {
      setActiveTabKey(tab);
    }
  }, [searchParams]);

  const onTabChange = (key: string) => {
    setActiveTabKey(key);

    const params = new URLSearchParams(searchParams);
    params.set("tab", key);
    setSearchParams(params);
  };

  return (
    <PageContainer>
      <Card className="gap-0 py-0">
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
      </Card>
    </PageContainer>
  );
};
