"use client";

import { type ColorPickerProps, ColorPicker as ColorPickerRaw } from "antd";
import { cn } from "cn";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group.tsx";

export type Props = ColorPickerProps & {
  value?: string | "#000";
};

const ColorPicker = ({ value, onChange, ...props }: Props) => {
  return (
    <ColorPickerRaw showText value={value} onChange={onChange} {...props}>
      <InputGroup>
        <InputGroupInput value={value} className={"disabled:opacity-100"} disabled />
        <InputGroupAddon>
          <div
            className={cn(
              "border",
              "w-8",
              "h-8",
              "p-0.75",
              "rounded-[6px]",
              "border-[#d9d9d9]",
              "cursor-pointer",
              "hover:border-[#1677FF]",
            )}
          >
            <div className={cn("w-6", "h-6", "rounded-[6px]")} style={{ backgroundColor: value }} />
          </div>
        </InputGroupAddon>
      </InputGroup>
    </ColorPickerRaw>
  );
};

export { ColorPicker };
