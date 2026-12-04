import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center gap-3">
      <Skeleton className="h-2 w-40" />
      <span className="text-muted-foreground text-sm">加载中…</span>
    </div>
  );
}
