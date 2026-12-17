import { Field, FieldContent, FieldDescription, FieldLabel } from "@workspace/ui/components/field";
import { Input } from "@workspace/ui/components/input";
import { Slider } from "@workspace/ui/components/slider";
import { type FC, useState } from "react";

interface SliderFieldProps {
  id: string;
  label: string;
  description?: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

/** 滑块 + 数字输入的统一写法：输入框保留草稿态，失焦或回车时才截断到区间内 */
export const SliderField: FC<SliderFieldProps> = ({ id, label, description, value, min, max, onChange }) => {
  const [draft, setDraft] = useState<string>(String(value));
  const [syncedValue, setSyncedValue] = useState<number>(value);

  // 外部值变化时重置草稿：在同一次渲染里完成，避免先渲染旧值再闪一下
  if (value !== syncedValue) {
    setSyncedValue(value);
    setDraft(String(value));
  }

  const commitDraft = () => {
    const parsed = Number.parseInt(draft, 10);
    if (Number.isNaN(parsed)) {
      setDraft(String(value));
      return;
    }
    onChange(Math.min(max, Math.max(min, parsed)));
  };

  return (
    <Field>
      <div className="flex items-center justify-between gap-3">
        <FieldLabel htmlFor={id}>{label}</FieldLabel>
        <Input
          id={id}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          className="h-8 w-16 text-center"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={commitDraft}
          onKeyDown={(event) => {
            if (event.key === "Enter") commitDraft();
          }}
        />
      </div>
      <FieldContent>
        <Slider
          min={min}
          max={max}
          step={1}
          value={[value]}
          onValueChange={(next) => {
            onChange(Array.isArray(next) ? (next[0] ?? value) : next);
          }}
        />
        {description ? <FieldDescription>{description}</FieldDescription> : null}
      </FieldContent>
    </Field>
  );
};

/** 三页统一的强度提示：按 log2 字符空间估算熵值 */
export const StrengthHint: FC<{ bits: number; suggestion?: string }> = ({
  bits,
  suggestion = "建议加长或增加可选字符",
}) => {
  if (!Number.isFinite(bits) || bits <= 0) {
    return null;
  }

  const rounded = Math.round(bits);
  const level = bits < 60 ? "强度偏低" : bits < 80 ? "强度中等" : "强度较高";

  return (
    <FieldDescription>
      约 {rounded} bit 熵 · {level}
      {bits < 60 ? `，${suggestion}` : ""}
    </FieldDescription>
  );
};
