import type { FC } from "react";
import { Outlet, useLocation } from "react-router";
import { AppSidebar } from "@/components/app-sidebar";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { menuData } from "@/layouts/next-menu-data";
import { findMenuItem } from "@/lib/utils";

const NextLayout: FC = () => {
  const { pathname } = useLocation();
  const current = findMenuItem(pathname, menuData);

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-3 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" />

          {current ? (
            <div className="flex min-w-0 flex-col gap-0.5">
              <h1 className="font-heading truncate text-sm font-medium">{current.name}</h1>
              {current.tips ? <p className="text-muted-foreground truncate text-xs">{current.tips}</p> : null}
            </div>
          ) : null}
        </header>
        <main className="h-full">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
};
export default NextLayout;
