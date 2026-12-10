import { cn } from "@workspace/ui/lib/utils";

import type { RichTextEditorControlsGroupProps } from "./types";

export const ControlsGroup = ({ children, className }: RichTextEditorControlsGroupProps) => (
  <div className={cn("rte-controls-group", className)}>{children}</div>
);
