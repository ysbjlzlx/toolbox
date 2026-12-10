import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import { Tooltip, TooltipContent } from "@workspace/ui/components/tooltip";
import type { ComponentProps, ReactNode } from "react";

/** 共享一个 Tooltip 实例的句柄：工具栏几十个按钮只挂一个浮层 */
type TooltipHandle = TooltipPrimitive.Handle<string>;

const createTooltipHandle = (): TooltipHandle => TooltipPrimitive.createHandle<string>();

/** 顶部挂一个宿主，内部按钮只需传 handle + payload */
const TooltipHost = ({
  handle,
  children,
  ...props
}: { handle: TooltipHandle; children?: ReactNode } & Omit<ComponentProps<typeof TooltipContent>, "children">) => (
  <>
    {children}
    <Tooltip handle={handle}>
      {({ payload }) => <TooltipContent {...props}>{payload as string}</TooltipContent>}
    </Tooltip>
  </>
);

export { createTooltipHandle, TooltipHost };
export type { TooltipHandle };
