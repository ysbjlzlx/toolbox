import { colors, culori } from "@repo/colors/tailwindcss";
import { Field, FieldLabel } from "@workspace/ui/components/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@workspace/ui/components/input-group";
import { values } from "es-toolkit/compat";
import type { FC } from "react";
import { useState } from "react";

type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

/** 原生取色器拿到不合法的十六进制会失效，这里兜一下 */
const HEX_PATTERN = /^#[\da-f]{6}$/i;

const toHexList = (palette: Record<string, string>): string[] =>
  values(palette).map((color) => culori.formatHex(color) ?? "#000000");

/** 模块级算一次，避免每次输入都重算三组色板 */
const palettes = [
  { label: "Gray", colors: toHexList(colors.gray) },
  { label: "Cyan", colors: toHexList(colors.cyan) },
  { label: "Red", colors: toHexList(colors.red) },
];

const ColorPicker: FC<Props> = ({ label, value, onChange }) => {
  const [presetsOpen, setPresetsOpen] = useState(false);
  const swatch = HEX_PATTERN.test(value) ? value : "#000000";

  return (
    <Field>
      <div className="flex items-center justify-between gap-2">
        <FieldLabel>{label}</FieldLabel>
        <button
          type="button"
          onClick={() => setPresetsOpen((open) => !open)}
          className="text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          {presetsOpen ? "收起预设" : "预设色板"}
        </button>
      </div>

      <InputGroup>
        <InputGroupAddon>
          <span className="relative inline-flex size-5 shrink-0 overflow-hidden rounded-[4px] ring-1 ring-foreground/20">
            <input
              type="color"
              aria-label={`${label}取色`}
              value={swatch}
              onChange={(event) => onChange(event.target.value.toUpperCase())}
              className="absolute -inset-2 size-[calc(100%+1rem)] cursor-pointer border-0 bg-transparent p-0"
            />
          </span>
        </InputGroupAddon>
        <InputGroupInput
          value={value}
          spellCheck={false}
          onChange={(event) => onChange(event.target.value)}
          className="font-mono text-xs"
        />
      </InputGroup>

      {presetsOpen ? (
        <div className="flex flex-col gap-1.5 rounded-lg border p-2">
          {palettes.map((palette) => (
            <div key={palette.label} className="flex items-center gap-2">
              <span className="w-8 shrink-0 text-[10px] text-muted-foreground">{palette.label}</span>
              <div className="grid flex-1 grid-cols-11 gap-1">
                {palette.colors.map((color) => (
                  <button
                    key={`${palette.label}-${color}`}
                    type="button"
                    title={color}
                    aria-label={`使用 ${color}`}
                    onClick={() => onChange(color.toUpperCase())}
                    className="h-4 w-full rounded-[3px] ring-1 ring-foreground/10 transition-transform hover:scale-110"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </Field>
  );
};

export { ColorPicker };
