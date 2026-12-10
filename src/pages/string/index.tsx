import { Card, CardContent } from "@workspace/ui/components/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@workspace/ui/components/tabs";
import type { FC } from "react";

import PageContainer from "@/components/PageContainer";

export const Component: FC = () => {
  return (
    <PageContainer>
      <Card>
        <CardContent>
          <Tabs defaultValue="base-x">
            <TabsList>
              <TabsTrigger value="base-x">Base-X</TabsTrigger>
            </TabsList>
            <TabsContent value="base-x">
              <p className="text-sm text-muted-foreground">Base-X 系列编码工具还在补充中。</p>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </PageContainer>
  );
};
