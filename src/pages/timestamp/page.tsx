import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@workspace/ui/components/input-group";
import { useLocalStorageState } from "ahooks";
import {
  formatISO,
  formatISO9075,
  formatRFC3339,
  formatRFC7231,
  fromUnixTime,
  getUnixTime,
  parse,
  parseISO,
} from "date-fns";
import type { ChangeEvent } from "react";
import { useMemo } from "react";

import { Icon } from "@/components/Icon";
import InputCopyable from "@/components/InputCopyable.tsx";
import { ConversionLayout, ToolPage, ToolPanel } from "@/components/ToolPage";
import { isDateStr, isMillisecond, isNumber, isUnixSecond } from "@/utils/validator.ts";

// 输入格式里年月日与时分秒都是完整的，参考日期不参与结果，用固定值保证解析是纯函数
const REFERENCE_DATE = new Date(0);

interface TimestampVO {
  tag: string;
  value: string;
}

export const Component = () => {
  // 刷新后保留上次输入；首次进入用当前时间
  const [input, setInput] = useLocalStorageState<string>("timestamp:input", {
    defaultValue: () => formatISO9075(new Date()),
  });

  const inputOnChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const refreshInputDate = () => {
    setInput(formatISO9075(new Date()));
  };

  const timeList = useMemo<TimestampVO[]>(() => {
    if (!input) {
      return [];
    }
    let instance: Date;
    if (isUnixSecond(input)) {
      instance = fromUnixTime(Number.parseInt(input, 10));
    } else if (isMillisecond(input)) {
      instance = new Date(Number.parseInt(input, 10));
    } else if (isNumber(input)) {
      instance = fromUnixTime(Number.parseInt(input, 10));
    } else if (isDateStr(input, "yyyy-MM-dd HH:mm:ss")) {
      instance = parse(input, "yyyy-MM-dd HH:mm:ss", REFERENCE_DATE);
    } else if (isDateStr(input, "yyyy-MM-dd")) {
      instance = parse(input, "yyyy-MM-dd", REFERENCE_DATE);
    } else {
      instance = parseISO(input);
    }

    if (Number.isNaN(instance.valueOf())) {
      return [];
    }

    return [
      { tag: "秒时间戳", value: getUnixTime(instance).toString() },
      { tag: "毫秒时间戳", value: instance.valueOf().toString() },
      { tag: "ISO 8601", value: formatISO(instance) },
      { tag: "ISO 9075", value: formatISO9075(instance) },
      { tag: "RFC 3339", value: formatRFC3339(instance) },
      { tag: "RFC 7231", value: formatRFC7231(instance) },
    ];
  }, [input]);

  const invalid = input.trim().length > 0 && timeList.length === 0;

  return (
    <ToolPage title="时间戳转换" description="Unix 时间戳与日期时间互转，自动识别秒和毫秒">
      <ConversionLayout>
        <ToolPanel title="输入">
          <InputGroup className="h-10">
            <InputGroupInput
              value={input}
              onChange={inputOnChange}
              placeholder="10 位秒时间戳、13 位毫秒时间戳或 YYYY-MM-DD HH:mm:ss"
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                size="icon-xs"
                aria-label="使用当前时间"
                title="使用当前时间"
                onClick={refreshInputDate}
              >
                <Icon name="RefreshCcw" className="h-3.5 w-3.5" />
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
          <div className="flex flex-col gap-1.5">
            <p className="text-xs leading-relaxed text-muted-foreground">
              支持 10 位秒时间戳、13 位毫秒时间戳，以及 YYYY-MM-DD HH:mm:ss、YYYY-MM-DD 或 ISO 字符串。
            </p>
          </div>
        </ToolPanel>

        <ToolPanel title="结果">
          {invalid ? (
            <p className="rounded-lg bg-destructive/10 px-3 py-2 text-xs text-destructive">
              无法识别这个时间格式，支持 10 / 13 位时间戳或 YYYY-MM-DD HH:mm:ss
            </p>
          ) : timeList.length === 0 ? (
            <p className="text-sm text-muted-foreground">输入时间后实时转换</p>
          ) : (
            <div className="-mx-2 divide-y divide-border">
              {timeList.map((timestampVO) => (
                <InputCopyable key={timestampVO.tag} {...timestampVO} className="hover:bg-transparent" />
              ))}
            </div>
          )}
        </ToolPanel>
      </ConversionLayout>
    </ToolPage>
  );
};
