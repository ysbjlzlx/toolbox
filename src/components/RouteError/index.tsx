import { Button, buttonVariants } from "@workspace/ui/components/button";
import { useEffect } from "react";
import { isRouteErrorResponse, Link, useRouteError } from "react-router";

/** 路由级错误边界：页面组件抛错或 chunk 加载失败时给一个能自愈的出口 */
const RouteError = () => {
  const error = useRouteError();

  useEffect(() => {
    document.title = "页面出错了 · Toolbox";
  }, []);

  let detail = "页面渲染时遇到了未知错误。";

  if (isRouteErrorResponse(error)) {
    detail = `${error.status} ${error.statusText}`;
  } else if (error instanceof Error && error.message) {
    detail = error.message;
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-3 bg-background px-6 text-center">
      <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground">ERROR</p>
      <h1 className="text-2xl font-medium tracking-tight">页面出错了</h1>
      <p className="max-w-md text-sm break-all text-muted-foreground">{detail}</p>
      <div className="mt-2 flex items-center gap-2">
        <Button
          className="rounded-full"
          onClick={() => {
            window.location.reload();
          }}
        >
          重新加载
        </Button>
        <Link to="/" className={`${buttonVariants({ variant: "outline" })} rounded-full`}>
          回到工具箱
        </Link>
      </div>
    </div>
  );
};

export default RouteError;
