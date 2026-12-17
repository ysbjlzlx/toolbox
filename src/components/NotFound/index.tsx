import { buttonVariants } from "@workspace/ui/components/button";
import { useEffect } from "react";
import { Link } from "react-router";

const NotFound = () => {
  useEffect(() => {
    document.title = "页面不存在 · Toolbox";
  }, []);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-3 bg-background px-6 text-center">
      <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground">404</p>
      <h1 className="text-2xl font-medium tracking-tight">页面不存在</h1>
      <p className="max-w-sm text-sm text-muted-foreground">链接可能已经失效，或者这个工具还没做出来。</p>
      <Link to="/" className={`${buttonVariants()} mt-2 rounded-full`}>
        回到工具箱
      </Link>
    </div>
  );
};

export default NotFound;
