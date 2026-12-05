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
import { useEffect, useState } from "react";

import InputCopyable from "@/components/InputCopyable.tsx";
import PageContainer from "@/components/PageContainer";
import { Card, CardContent } from "@/components/ui/card";
import { Icon } from "@/components/ui/Icon.tsx";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { isDateStr, isMillisecond, isNumber, isUnixSecond } from "@/utils/validator.ts";

interface TimestampVO {
  tag: string;
  value: string;
}

export const Component = () => {
  const [input, setInput] = useState<string>(() => formatISO9075(new Date()));
  const [timeList, setTimeList] = useState<TimestampVO[]>([]);

  const inputOnChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const refreshInputDate = () => {
    setInput(formatISO9075(new Date()));
  };

  useEffect(() => {
    if (input === null || input === undefined || input === "") {
      return;
    }
    let instance: Date;
    if (isUnixSecond(input)) {
      instance = fromUnixTime(Number.parseInt(input, 10));
    } else if (isMillisecond(input)) {
      instance = new Date(Number.parseInt(input, 10));
    } else if (isNumber(input)) {
      instance = fromUnixTime(Number.parseInt(input, 10));
    } else if (isDateStr(input, "yyyy-MM-dd HH:mm:ss")) {
      instance = parse(input, "yyyy-MM-dd HH:mm:ss", new Date());
    } else if (isDateStr(input, "yyyy-MM-dd")) {
      instance = parse(input, "yyyy-MM-dd", new Date());
    } else {
      instance = parseISO(input);
    }

    setTimeList([
      { tag: "秒时间戳", value: getUnixTime(instance).toString() },
      { tag: "毫秒时间戳", value: instance.valueOf().toString() },
      { tag: "ISO 8601", value: formatISO(instance) },
      { tag: "ISO 9075", value: formatISO9075(instance) },
      { tag: "RFC 3339", value: formatRFC3339(instance) },
      { tag: "RFC 7231", value: formatRFC7231(instance) },
    ]);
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

          <div className="-mx-3 divide-y divide-border">
            {timeList.map((timestampVO) => (
              <InputCopyable key={timestampVO.tag} {...timestampVO} />
            ))}
          </div>
        </CardContent>
      </Card>
    </PageContainer>
  );
};
