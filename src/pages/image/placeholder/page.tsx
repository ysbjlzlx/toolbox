import { Button } from "@workspace/ui/components/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@workspace/ui/components/card";
import { Field, FieldDescription, FieldLabel } from "@workspace/ui/components/field";
import { Input } from "@workspace/ui/components/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@workspace/ui/components/tabs";
import type { FC } from "react";
import { useMemo, useState } from "react";

import PageContainer from "@/components/PageContainer";
import type { PlaceholderConfig } from "@/components/placeholder";
import LocalImage from "@/components/placeholder/LocalImage.tsx";
import RemotePreview from "@/components/placeholder/RemotePreview.tsx";
import { imageServices } from "@/components/placeholder/services.ts";
import { clampSize, defaultConfig, isValidSize, MAX_SIZE, normalizeSuffix } from "@/components/placeholder/util.ts";

import { ColorPicker } from "./color-picker.tsx";

const initialConfig = defaultConfig();

const sizePresets = [
  { label: "1:1", width: 800, height: 800 },
  { label: "4:3", width: 800, height: 600 },
  { label: "16:9", width: 1920, height: 1080 },
  { label: "横幅", width: 1200, height: 630 },
  { label: "手机", width: 375, height: 812 },
];

const suffixOptions = [
  { label: "PNG", value: ".png" },
  { label: "JPG", value: ".jpg" },
  { label: "SVG", value: ".svg" },
];

const sources = [
  { key: "local", label: "本地生成", shortLabel: "本地生成" },
  ...imageServices.map((service) => ({
    key: service.key,
    label: service.label,
    shortLabel: service.shortLabel,
  })),
];

export const Component: FC = () => {
  const [width, setWidth] = useState<string>(String(initialConfig.width));
  const [height, setHeight] = useState<string>(String(initialConfig.height));
  const [suffix, setSuffix] = useState<string | null>(initialConfig.suffix);
  const [bgColor, setBgColor] = useState<string>(initialConfig.bgColor);
  const [textColor, setTextColor] = useState<string>(initialConfig.textColor);
  const [text, setText] = useState<string>(initialConfig.text);
  const [activeKey, setActiveKey] = useState<string>(sources[0].key);

  const config = useMemo<PlaceholderConfig>(
    () => ({
      width: clampSize(width, initialConfig.width),
      height: clampSize(height, initialConfig.height),
      suffix: normalizeSuffix(suffix),
      bgColor,
      textColor,
      text,
    }),
    [width, height, suffix, bgColor, textColor, text],
  );

  const sizeWarnings = useMemo(() => {
    const warnings: string[] = [];
    if (!isValidSize(width)) {
      warnings.push(`宽度需在 1~${MAX_SIZE} 之间，当前按 ${config.width} 生成`);
    }
    if (!isValidSize(height)) {
      warnings.push(`高度需在 1~${MAX_SIZE} 之间，当前按 ${config.height} 生成`);
    }
    return warnings;
  }, [width, height, config.width, config.height]);

  const activeSource = sources.find((source) => source.key === activeKey) ?? sources[0];

  const renderPreview = (key: string) => {
    if (key === "local") {
      return <LocalImage {...config} />;
    }

    const service = imageServices.find((item) => item.key === key);
    if (!service) {
      return null;
    }

    return (
      <RemotePreview
        url={service.buildUrl(config)}
        width={config.width}
        height={config.height}
        text={config.text}
        note={service.note?.(config)}
      />
    );
  };

  return (
    <PageContainer size="wide">
      <header className="shrink-0">
        <p className="text-sm text-muted-foreground">
          调好尺寸与配色实时预览。本地生成可直接导出图片，在线服务则复制链接贴到代码里。
        </p>
      </header>

      <div className="grid items-start gap-4 lg:grid-cols-[360px_minmax(0,1fr)]">
        <Card size="sm">
          <CardHeader>
            <CardTitle>参数</CardTitle>
            <CardDescription>修改后右侧即时更新</CardDescription>
          </CardHeader>

          <CardContent className="flex flex-col gap-4">
            <Field>
              <FieldLabel>常用尺寸</FieldLabel>
              <div className="flex flex-wrap gap-1.5">
                {sizePresets.map((preset) => {
                  const active = width === String(preset.width) && height === String(preset.height);
                  return (
                    <Button
                      key={preset.label}
                      size="xs"
                      variant={active ? "secondary" : "outline"}
                      onClick={() => {
                        setWidth(String(preset.width));
                        setHeight(String(preset.height));
                      }}
                    >
                      {preset.label}
                    </Button>
                  );
                })}
              </div>
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field>
                <FieldLabel htmlFor="width">宽度</FieldLabel>
                <Input
                  id="width"
                  inputMode="numeric"
                  placeholder={`1-${MAX_SIZE}`}
                  value={width}
                  onChange={(event) => setWidth(event.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="height">高度</FieldLabel>
                <Input
                  id="height"
                  inputMode="numeric"
                  placeholder={`1-${MAX_SIZE}`}
                  value={height}
                  onChange={(event) => setHeight(event.target.value)}
                />
              </Field>
            </div>

            <Field>
              <FieldLabel>导出格式</FieldLabel>
              <Select items={suffixOptions} value={suffix} onValueChange={(val) => setSuffix(val)}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="格式" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {suffixOptions.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>

            <ColorPicker label="背景色" value={bgColor} onChange={setBgColor} />
            <ColorPicker label="文字色" value={textColor} onChange={setTextColor} />

            <Field>
              <FieldLabel htmlFor="text">文本</FieldLabel>
              <Input
                id="text"
                value={text}
                placeholder="留空则只输出纯色块"
                onChange={(event) => setText(event.target.value)}
              />
              <FieldDescription>文字固定居中，字号 24px。</FieldDescription>
            </Field>

            {sizeWarnings.map((warning) => (
              <p key={warning} className="text-xs text-amber-600">
                {warning}
              </p>
            ))}
          </CardContent>
        </Card>

        <Card size="sm" className="lg:sticky lg:top-4">
          <CardHeader>
            <CardTitle>预览</CardTitle>
            <CardDescription>
              {activeSource.label} · {config.width} × {config.height} · {config.suffix.slice(1).toUpperCase()}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <Tabs value={activeKey} onValueChange={(value) => setActiveKey(String(value))} className="gap-4">
              <TabsList className="w-full">
                {sources.map((source) => (
                  <TabsTrigger key={source.key} value={source.key} className="text-xs">
                    <span className="truncate">{source.shortLabel}</span>
                  </TabsTrigger>
                ))}
              </TabsList>

              {sources.map((source) => (
                <TabsContent key={source.key} value={source.key}>
                  {renderPreview(source.key)}
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
};
