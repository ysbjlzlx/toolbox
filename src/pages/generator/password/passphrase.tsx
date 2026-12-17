import { Button } from "@workspace/ui/components/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@workspace/ui/components/collapsible";
import { Field, FieldContent, FieldDescription, FieldLabel } from "@workspace/ui/components/field";
import { Input } from "@workspace/ui/components/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import { sampleSize } from "es-toolkit";
import { type FC, useEffect, useMemo, useState } from "react";

import { RandomTextResult } from "@/components/RandomTextResult";

import { SliderField, StrengthHint } from "./shared";

const WORDLIST_URL = "/text/orchard-street-medium.txt";
const MIN_WORDS = 3;
const MAX_WORDS = 10;
const DEFAULT_WORDS = 5;
const PREVIEW_LIMIT = 200;

const separatorOptions = [
  { label: "连字符 -", value: "-" },
  { label: "句点 .", value: "." },
  { label: "下划线 _", value: "_" },
  { label: "空格", value: " " },
  { label: "无分隔", value: "" },
];

const caseOptions = [
  { label: "全小写", value: "lower" },
  { label: "首字母大写", value: "capitalize" },
];

const buildPhrase = (words: string[], count: number, separator: string, caseStyle: string) => {
  const picked = sampleSize(words, count).map((word) =>
    caseStyle === "capitalize" ? word.charAt(0).toUpperCase() + word.slice(1) : word,
  );

  return picked.join(separator);
};

export const Passphrase: FC = () => {
  const [words, setWords] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [count, setCount] = useState<number>(DEFAULT_WORDS);
  const [separator, setSeparator] = useState<string>("-");
  const [caseStyle, setCaseStyle] = useState<string>("lower");
  const [phrase, setPhrase] = useState<string>("");
  const [keyword, setKeyword] = useState<string>("");

  useEffect(() => {
    let cancelled = false;

    fetch(WORDLIST_URL)
      .then((response) => response.text())
      .then((text) => {
        if (cancelled) return;

        const nextWords = text
          .split(/\r?\n/)
          .map((word) => word.trim())
          .filter((word) => word.length > 0);

        setWords(nextWords);
        setPhrase(buildPhrase(nextWords, DEFAULT_WORDS, "-", "lower"));
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // 词表或任一参数变化都在事件里重新生成，渲染阶段保持纯净
  const regenerate = (patch?: { count?: number; separator?: string; caseStyle?: string }) => {
    if (words.length === 0) {
      return;
    }
    setPhrase(buildPhrase(words, patch?.count ?? count, patch?.separator ?? separator, patch?.caseStyle ?? caseStyle));
  };

  const handleCountChange = (nextCount: number) => {
    setCount(nextCount);
    regenerate({ count: nextCount });
  };

  const handleSeparatorChange = (nextValue: string | null) => {
    const nextSeparator = nextValue ?? "-";
    setSeparator(nextSeparator);
    regenerate({ separator: nextSeparator });
  };

  const handleCaseStyleChange = (nextValue: string | null) => {
    const nextCaseStyle = nextValue ?? "lower";
    setCaseStyle(nextCaseStyle);
    regenerate({ caseStyle: nextCaseStyle });
  };

  const entropy = useMemo(
    () => (words.length > 0 ? Math.round(count * Math.log2(words.length)) : 0),
    [count, words.length],
  );

  const filteredWords = useMemo(() => {
    const lowerKeyword = keyword.trim().toLowerCase();
    if (lowerKeyword.length === 0) {
      return words;
    }
    return words.filter((word) => word.toLowerCase().includes(lowerKeyword));
  }, [keyword, words]);

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[360px_minmax(0,1fr)]">
      <div className="flex flex-col gap-4">
        <SliderField
          id="passphrase-count"
          label="单词数量"
          description={`${MIN_WORDS} ~ ${MAX_WORDS} 个，默认 ${DEFAULT_WORDS} 个`}
          value={count}
          min={MIN_WORDS}
          max={MAX_WORDS}
          onChange={handleCountChange}
        />

        <Field>
          <FieldLabel htmlFor="passphrase-separator">分隔符</FieldLabel>
          <Select items={separatorOptions} value={separator} onValueChange={handleSeparatorChange}>
            <SelectTrigger id="passphrase-separator" className="w-full">
              <SelectValue placeholder="分隔符" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {separatorOptions.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>

        <Field>
          <FieldLabel htmlFor="passphrase-case">大小写</FieldLabel>
          <Select items={caseOptions} value={caseStyle} onValueChange={handleCaseStyleChange}>
            <SelectTrigger id="passphrase-case" className="w-full">
              <SelectValue placeholder="大小写" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {caseOptions.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
      </div>

      <div className="flex flex-col gap-4">
        <Field>
          <FieldLabel>生成短语</FieldLabel>
          <FieldContent>
            <RandomTextResult
              text={loading ? "正在加载词表……" : phrase}
              copyBtnText="复制短语"
              refreshBtnText="重新生成"
              onClickRefreshBtn={() => regenerate()}
            />
            {loading ? (
              <FieldDescription>词表体积约 66KB，首次进入需要几百毫秒</FieldDescription>
            ) : (
              <StrengthHint bits={entropy} />
            )}
          </FieldContent>
        </Field>

        <Collapsible>
          <CollapsibleTrigger
            render={
              <Button variant="ghost" size="sm" className="w-full justify-between px-0">
                <span>词表预览</span>
                <span className="text-xs text-muted-foreground">
                  {filteredWords.length.toLocaleString()} / {words.length.toLocaleString()}
                </span>
              </Button>
            }
          />
          <CollapsibleContent className="flex flex-col gap-3 pt-2">
            <Input placeholder="按片段筛选单词" value={keyword} onChange={(event) => setKeyword(event.target.value)} />
            <div className="max-h-64 overflow-y-auto rounded-md border p-3 font-mono text-xs">
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                {filteredWords.slice(0, PREVIEW_LIMIT).map((word) => (
                  <span key={word}>{word}</span>
                ))}
              </div>
              {filteredWords.length > PREVIEW_LIMIT ? (
                <div className="mt-2 text-muted-foreground">仅显示前 {PREVIEW_LIMIT} 个，输入关键字继续筛选</div>
              ) : null}
              {filteredWords.length === 0 ? (
                <div className="text-muted-foreground">{loading ? "词表加载中……" : "没有匹配的单词"}</div>
              ) : null}
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  );
};
