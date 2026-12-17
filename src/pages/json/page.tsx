import { Button } from "@workspace/ui/components/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@workspace/ui/components/tabs";
import { last } from "es-toolkit";

import { Icon } from "@/components/Icon";
import { ToolPage } from "@/components/ToolPage";
import useJsonTabStore from "@/stores/JsonTabStore.ts";

import JsonEditor from "./JsonEditor.tsx";
import { clearJsonEditorState } from "./storage.ts";

export const Component = () => {
  const { jsonTabs, activeKey, addJsonTab, removeJsonTab, setActiveKey } = useJsonTabStore();

  const add = () => {
    const maxKey = jsonTabs.length > 0 ? Math.max(...jsonTabs.map(Number)) : 0;
    const newKey = `${maxKey + 1}`;
    addJsonTab(newKey);
    setActiveKey(newKey);
  };

  const remove = (targetKey: string) => {
    const remaining = jsonTabs.filter((key) => key !== targetKey);
    removeJsonTab(targetKey);
    clearJsonEditorState(targetKey);

    // 至少保留一个标签，且删掉当前标签时切到最后一个
    if (remaining.length === 0) {
      addJsonTab("0");
      setActiveKey("0");
      return;
    }
    if (targetKey === activeKey) {
      setActiveKey(last(remaining) ?? "0");
    }
  };

  return (
    <ToolPage size="wide" fill title="JSON 编辑器" description="多标签编辑，实时语法校验">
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
                  className="absolute right-1 text-muted-foreground hover:text-foreground"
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
          <TabsContent key={key} value={key} className="min-h-0 flex-1 overflow-hidden rounded-lg">
            <JsonEditor tabKey={key} />
          </TabsContent>
        ))}
      </Tabs>
    </ToolPage>
  );
};
