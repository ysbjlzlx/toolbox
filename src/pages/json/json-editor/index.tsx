import { last } from "es-toolkit";
import { useState } from "react";

import PageContainer from "@/components/PageContainer";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/Icon.tsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import useJsonTabStore from "@/stores/JsonTabStore.ts";
import JsonEditor from "./JsonEditor.tsx";

export const Component = () => {
  const { jsonTabs, activeKey, addJsonTab, removeJsonTab, setActiveKey } = useJsonTabStore();
  // 用于强制刷新：删除当前激活的标签后需要重置选中项
  const [, setTick] = useState<number>(0);

  const add = () => {
    const maxKey = jsonTabs.length > 0 ? Math.max(...jsonTabs.map(Number)) : 0;
    const newKey = `${maxKey + 1}`;
    addJsonTab(newKey);
    setActiveKey(newKey);
  };

  const remove = (targetKey: string) => {
    const remaining = jsonTabs.filter((key) => key !== targetKey);
    removeJsonTab(targetKey);
    localStorage.removeItem(`json-${targetKey}`);

    if (remaining.length === 0) {
      addJsonTab("0");
      setActiveKey("0");
    } else if (targetKey === activeKey) {
      setActiveKey(last(remaining) ?? "0");
    }
    setTick((value) => value + 1);
  };

  return (
    <PageContainer size="wide" className="overflow-hidden">
      <Tabs value={activeKey} onValueChange={setActiveKey} className="flex min-h-0 flex-1 flex-col gap-3">
        <div className="flex shrink-0 items-center gap-2">
          <TabsList className="h-9 flex-wrap justify-start">
            {jsonTabs.map((key) => (
              <div key={key} className="relative flex items-center">
                <TabsTrigger value={key} className="pr-7 pl-3">
                  {`Tab ${key}`}
                </TabsTrigger>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  aria-label={`关闭 Tab ${key}`}
                  className="text-muted-foreground hover:text-foreground absolute right-1"
                  onClick={(event) => {
                    event.stopPropagation();
                    remove(key);
                  }}
                >
                  <Icon name="X" className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </TabsList>
          <Button variant="ghost" size="icon-sm" aria-label="新建标签页" onClick={add}>
            <Icon name="Plus" />
          </Button>
        </div>

        {jsonTabs.map((key) => (
          <TabsContent key={key} value={key} className="min-h-0 flex-1 overflow-hidden rounded-lg border p-2">
            <JsonEditor idx={key} />
          </TabsContent>
        ))}
      </Tabs>
    </PageContainer>
  );
};
