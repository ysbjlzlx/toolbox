import { cn } from "@workspace/ui/lib/utils";
import type { ComponentProps, ReactNode } from "react";

import PageContainer, { type PageContainerSize } from "@/components/PageContainer";

interface ToolPageProps extends Omit<ComponentProps<"div">, "title"> {
  title: string;
  description?: string;
  actions?: ReactNode;
  size?: PageContainerSize;
  fill?: boolean;
}

/** 工具页统一外层：标题区 + 内容区，宽度与留白由 PageContainer 统一控制 */
export function ToolPage({
  title,
  description,
  actions,
  size = "default",
  fill = false,
  children,
  ...props
}: ToolPageProps) {
  return (
    <PageContainer size={size} fill={fill} {...props}>
      <header className="flex shrink-0 flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
        </div>
        {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
      </header>
      {children}
    </PageContainer>
  );
}

interface ToolPanelProps extends Omit<ComponentProps<"section">, "title"> {
  title?: string;
  description?: string;
  actions?: ReactNode;
}

/** 工具页里的基础面板：去掉多层 Card 嵌套，只用细边框与背景分层 */
export function ToolPanel({ title, description, actions, className, children, ...props }: ToolPanelProps) {
  return (
    <section className={cn("flex min-w-0 flex-col gap-4 rounded-xl border bg-card p-4 md:p-5", className)} {...props}>
      {title || description || actions ? (
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-0.5">
            {title ? <h2 className="text-sm font-medium">{title}</h2> : null}
            {description ? <p className="text-xs text-muted-foreground">{description}</p> : null}
          </div>
          {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

/** 转换类工具的双栏模板：桌面上输入与结果并排，移动端上下堆叠 */
export function ConversionLayout({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("grid items-start gap-4 md:grid-cols-2", className)}>{children}</div>;
}
