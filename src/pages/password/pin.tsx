import { Field, FieldContent, FieldLabel } from "@workspace/ui/components/field";
import { customAlphabet } from "nanoid";
import { numbers } from "nanoid-dictionary";
import { type FC, useMemo, useState } from "react";

import { RandomTextResult } from "@/components/RandomTextResult";

import { SliderField, StrengthHint } from "./shared";

const MIN_LENGTH = 3;
const MAX_LENGTH = 12;
const DEFAULT_LENGTH = 6;

const random = customAlphabet(numbers, DEFAULT_LENGTH);

export const Pin: FC = () => {
  const [length, setLength] = useState<number>(DEFAULT_LENGTH);
  const [value, setValue] = useState<string>(() => random(DEFAULT_LENGTH));

  const bits = useMemo(() => length * Math.log2(10), [length]);

  const handleLengthChange = (nextLength: number) => {
    setLength(nextLength);
    setValue(random(nextLength));
  };

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[360px_minmax(0,1fr)]">
      <SliderField
        id="pin-length"
        label="长度"
        description={`${MIN_LENGTH} ~ ${MAX_LENGTH} 位纯数字`}
        value={length}
        min={MIN_LENGTH}
        max={MAX_LENGTH}
        onChange={handleLengthChange}
      />

      <Field>
        <FieldLabel>生成密码</FieldLabel>
        <FieldContent>
          <RandomTextResult
            text={value}
            copyBtnText="复制密码"
            refreshBtnText="刷新密码"
            onClickRefreshBtn={() => {
              setValue(random(length));
            }}
          />
          <StrengthHint bits={bits} suggestion="纯数字可选空间有限，建议至少 8 位" />
        </FieldContent>
      </Field>
    </div>
  );
};
