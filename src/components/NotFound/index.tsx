import { Link } from "react-router";

const NotFound = () => {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-2">
      <h1 className="text-lg font-medium">404 · Page Not Found</h1>
      <Link to="/" className="text-muted-foreground text-sm underline-offset-4 hover:underline">
        返回首页
      </Link>
    </div>
  );
};

export default NotFound;
