import { Card, CardContent } from "@workspace/ui/components/card";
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
import PageContainer from "@/components/PageContainer";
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

  return (
    <PageContainer size="narrow">
      <Card>
        <CardContent className="flex flex-col gap-4">
          <InputGroup className="h-9">
            <InputGroupInput
              value={input}
              onChange={inputOnChange}
              placeholder="请输入 10 位数字（秒）、13 位数字（毫秒）或者 YYYY-MM-DD HH:mm:ss 格式字符串"
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton size="icon-xs" aria-label="使用当前时间" onClick={refreshInputDate}>
                <Icon name="RefreshCcw" className="h-3.5 w-3.5" />
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>

          {timeList.length === 0 && input ? (
            <p className="px-3 py-6 text-center text-sm text-muted-foreground">
              无法识别这个时间格式，支持 10 / 13 位时间戳或 YYYY-MM-DD HH:mm:ss
            </p>
          ) : (
            <div className="-mx-3 divide-y divide-border">
              {timeList.map((timestampVO) => (
                <InputCopyable key={timestampVO.tag} {...timestampVO} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </PageContainer>
  );
};
