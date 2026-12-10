import type { ChainedCommands, Editor } from "@tiptap/core";
import { useEditorState } from "@tiptap/react";
import { Toggle } from "@workspace/ui/components/toggle";
import { TooltipTrigger } from "@workspace/ui/components/tooltip";
import { cn } from "@workspace/ui/lib/utils";
import React, { useContext } from "react";

import type { RichTextEditorIcons } from "../icon-types";
import type { RichTextEditorLabels } from "../labels";
import { RichTextEditorContext, useRichTextEditorContext } from "../rte-context";
import type { RichTextEditorControlProps } from "../types";

type IsActiveConfig =
  | { name: string; attributes?: Record<string, unknown> | string }
  | { attrs: Record<string, unknown> };

type ChainCommand = (attributes?: Record<string, unknown> | string) => Pick<ChainedCommands, "run">;

interface CreateControlProps {
  label: keyof RichTextEditorLabels;
  iconKey: Exclude<keyof RichTextEditorIcons, "languageIcons">;
  isActive?: IsActiveConfig;
  isDisabled?: (editor: Editor) => boolean;
  operation: { name: string; attributes?: Record<string, unknown> | string };
}

export const RichTextEditorTooltip = ({ children, label }: { children: React.ReactElement; label: string }) => {
  const tooltip = useContext(RichTextEditorContext)?.tooltip;
  if (!tooltip) {
    return children;
  }
  return <TooltipTrigger handle={tooltip} payload={label} render={children} />;
};

export const RichTextEditorControl = ({
  active = false,
  interactive: _interactive = true,
  className,
  children,
  onMouseDown,
  onClick,
  disabled,
  ...props
}: RichTextEditorControlProps) => {
  const toggle = (
    <Toggle
      pressed={active}
      disabled={disabled}
      aria-label={props["aria-label"]}
      className={cn("rte-control-button", className)}
      onMouseDown={(e) => {
        e.preventDefault();
        onMouseDown?.(e);
      }}
      onPressedChange={() => onClick?.({} as React.MouseEvent<HTMLButtonElement>)}
    >
      {children}
    </Toggle>
  );

  return props.title ? <RichTextEditorTooltip label={props.title}>{toggle}</RichTextEditorTooltip> : toggle;
};

const resolveIsActive = (editor: Editor | null, config?: IsActiveConfig): boolean => {
  if (!editor || !config) {
    return false;
  }
  if ("attrs" in config) {
    return editor.isActive(config.attrs);
  }
  return editor.isActive(config.name, config.attributes);
};

export const createControl = ({ label, iconKey, isActive, isDisabled, operation }: CreateControlProps) => {
  const Control = ({ className }: { className?: string }) => {
    const { editor, labels, icons } = useRichTextEditorContext();
    const ariaLabel = labels[label] as string;

    // 订阅事务号让组件在光标/格式变化时重渲染，状态本身在这里同步算，避免读到过期快照
    useEditorState({ editor: editor ?? null, selector: ({ transactionNumber }) => transactionNumber });

    const safeEditor = editor && !editor.isDestroyed ? editor : null;
    const active = resolveIsActive(safeEditor, isActive);
    const disabled = safeEditor ? (isDisabled?.(safeEditor) ?? false) : true;

    return (
      <RichTextEditorControl
        active={active}
        disabled={disabled}
        aria-label={ariaLabel}
        title={ariaLabel}
        className={className}
        onClick={() => {
          if (!editor || editor.isDestroyed) {
            return;
          }
          const commands = editor.chain().focus() as unknown as Record<string, ChainCommand>;
          commands[operation.name]?.(operation.attributes).run();
        }}
      >
        {icons[iconKey]}
      </RichTextEditorControl>
    );
  };

  Control.displayName = `RichTextEditor.${String(label)}`;
  return Control;
};
