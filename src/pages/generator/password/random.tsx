import { Checkbox } from "@workspace/ui/components/checkbox";
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from "@workspace/ui/components/field";
import { type FC, useMemo, useState } from "react";

import { RandomTextResult } from "@/components/RandomTextResult";
import { type GeneratePasswordOptions, generatePassword, getPasswordCharsetSize } from "@/lib/random-string-utils.ts";

import { SliderField, StrengthHint } from "./shared";

const MIN_LENGTH = 6;
const MAX_LENGTH = 64;
const DEFAULT_LENGTH = 12;

const initialOptions: GeneratePasswordOptions = {
  length: DEFAULT_LENGTH,
  numbers: true,
  lowercase: true,
  uppercase: true,
  symbols: false,
  nolookalikes: true,
  includeAllTypes: true,
};

const charsetOptions = [
  { id: "option-number", key: "numbers" as const, label: "数字", description: "0 ~ 9" },
  { id: "option-lowercase", key: "lowercase" as const, label: "小写字母", description: "a ~ z" },
  { id: "option-uppercase", key: "uppercase" as const, label: "大写字母", description: "A ~ Z" },
  { id: "option-symbols", key: "symbols" as const, label: "符号", description: "! @ # $ % & * ( ) ." },
];

export const Random: FC = () => {
  const [generatorOptions, setGeneratorOptions] = useState<GeneratePasswordOptions>(initialOptions);
  const [randomString, setRandomString] = useState<string>(() => generatePassword(initialOptions));

  const bits = useMemo(
    () => generatorOptions.length * Math.log2(getPasswordCharsetSize(generatorOptions)),
    [generatorOptions],
  );

  // 选项变化即重新生成，随机串只在事件里产生，不放进渲染过程
  const updateOptions = (patch: Partial<GeneratePasswordOptions>) => {
    const nextOptions = { ...generatorOptions, ...patch };
    setGeneratorOptions(nextOptions);
    setRandomString(generatePassword(nextOptions));
  };

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[360px_minmax(0,1fr)]">
      <div className="flex flex-col gap-4">
        <FieldGroup className="gap-3">
          {charsetOptions.map((item) => (
            <Field key={item.id} orientation="horizontal">
              <Checkbox
                id={item.id}
                name={item.id}
                checked={Boolean(generatorOptions[item.key])}
                onCheckedChange={(checked) => updateOptions({ [item.key]: Boolean(checked) })}
              />
              <FieldContent>
                <FieldLabel htmlFor={item.id}>{item.label}</FieldLabel>
                <FieldDescription>{item.description}</FieldDescription>
              </FieldContent>
            </Field>
          ))}
        </FieldGroup>

        <FieldGroup className="gap-3">
          <Field orientation="horizontal">
            <Checkbox
              id="option-nolookalikes"
              name="option-nolookalikes"
              checked={Boolean(generatorOptions.nolookalikes)}
              onCheckedChange={(checked) => updateOptions({ nolookalikes: Boolean(checked) })}
            />
            <FieldContent>
              <FieldLabel htmlFor="option-nolookalikes">排除相似的字符</FieldLabel>
              <FieldDescription>0 1 2 5 l o s u v I O S Z</FieldDescription>
            </FieldContent>
          </Field>

          <Field orientation="horizontal">
            <Checkbox
              id="option-includeAllTypes"
              name="option-includeAllTypes"
              checked={Boolean(generatorOptions.includeAllTypes)}
              onCheckedChange={(checked) => updateOptions({ includeAllTypes: Boolean(checked) })}
            />
            <FieldContent>
              <FieldLabel htmlFor="option-includeAllTypes">包含每一种字符</FieldLabel>
            </FieldContent>
          </Field>
        </FieldGroup>

        <SliderField
          id="random-length"
          label="长度"
          description={`${MIN_LENGTH} ~ ${MAX_LENGTH} 位`}
          value={generatorOptions.length}
          min={MIN_LENGTH}
          max={MAX_LENGTH}
          onChange={(length) => updateOptions({ length })}
        />
      </div>

      <Field>
        <FieldLabel>生成密码</FieldLabel>
        <FieldContent>
          <RandomTextResult
            text={randomString}
            copyBtnText="复制密码"
            refreshBtnText="刷新密码"
            onClickRefreshBtn={() => {
              setRandomString(generatePassword(generatorOptions));
            }}
          />
          <StrengthHint bits={bits} />
        </FieldContent>
      </Field>
    </div>
  );
};
