import { colors, culori } from "@repo/colors/tailwindcss";
import type { ColorPickerProps, TabsProps } from "antd";
import { App as AntdApp, Card, Tabs, Typography } from "antd";
import { values } from "es-toolkit/compat";
import { type FC, useMemo, useState } from "react";
import type { PlaceholderConfig } from "@/components/placeholder";
import LocalImage from "@/components/placeholder/LocalImage.tsx";
import RemotePreview from "@/components/placeholder/RemotePreview.tsx";
import { imageServices } from "@/components/placeholder/services.ts";
import { clampSize, defaultConfig, isValidSize, MAX_SIZE, normalizeSuffix } from "@/components/placeholder/util.ts";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ColorPicker } from "./color-picker.tsx";

const initialConfig = defaultConfig();

const suffixOptions = [
  { label: "PNG", value: ".png" },
  { label: "JPG", value: ".jpg" },
  { label: "SVG", value: ".svg" },
];

export const Component: FC = () => {
  const [width, setWidth] = useState<string>(String(initialConfig.width));
  const [height, setHeight] = useState<string>(String(initialConfig.height));
  const [suffix, setSuffix] = useState<string | null>(initialConfig.suffix);
  const [bgColor, setBgColor] = useState<string>(initialConfig.bgColor);
  const [textColor, setTextColor] = useState<string>(initialConfig.textColor);
  const [text, setText] = useState<string>(initialConfig.text);

  // 派生状态直接用 useMemo，不再往 state 里回写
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

  const { formatHex } = culori;

  const colorPresets: ColorPickerProps["presets"] = useMemo(() => {
    return [
      {
        label: "Gray",
        colors: values(colors.gray).map((c) => formatHex(c) || ""),
      },
      {
        label: "Cyan",
        colors: values(colors.cyan).map((c) => formatHex(c) || ""),
      },
      {
        label: "Red",
        colors: values(colors.red).map((c) => formatHex(c) || ""),
      },
    ];
  }, []);

  const tabsProps: TabsProps = {
    items: [
      {
        key: "local",
        label: "本地生成",
        children: <LocalImage {...config} />,
      },
      ...imageServices.map((service) => ({
        key: service.key,
        label: service.label,
        children: (
          <RemotePreview
            url={service.buildUrl(config)}
            width={config.width}
            height={config.height}
            text={config.text}
            note={service.note?.(config)}
          />
        ),
      })),
    ],
  };

  return (
    <AntdApp component={false}>
      <div className="mx-auto max-w-screen-lg p-4">
        <Card>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            <Field>
              <FieldLabel htmlFor="width">宽度</FieldLabel>
              <Input
                id="width"
                type="number"
                min={1}
                max={MAX_SIZE}
                placeholder={`1-${MAX_SIZE}`}
                value={width}
                onChange={(e) => setWidth(e.target.value)}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="height">高度</FieldLabel>
              <Input
                id="height"
                type="number"
                min={1}
                max={MAX_SIZE}
                placeholder={`1-${MAX_SIZE}`}
                value={height}
                onChange={(e) => setHeight(e.target.value)}
              />
            </Field>
            <Field>
              <FieldLabel>格式</FieldLabel>
              <Select items={suffixOptions} value={suffix} onValueChange={(val) => setSuffix(val)}>
                <SelectTrigger>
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
            <Field>
              <FieldLabel>背景颜色</FieldLabel>
              <ColorPicker
                showText
                value={bgColor}
                onChange={(color) => {
                  setBgColor(color.toHexString());
                }}
                presets={colorPresets}
              />
            </Field>
            <Field>
              <FieldLabel>文本颜色</FieldLabel>
              <ColorPicker
                value={textColor}
                onChange={(color) => {
                  setTextColor(color.toHexString());
                }}
                presets={colorPresets}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="text">文本</FieldLabel>
              <Input id="text" type="text" value={text} onChange={(e) => setText(e.target.value)} />
            </Field>
          </div>

          {sizeWarnings.length > 0 ? (
            <div className="mt-3 flex flex-col gap-1">
              {sizeWarnings.map((warning) => (
                <Typography.Text key={warning} type="warning" className="text-xs">
                  {warning}
                </Typography.Text>
              ))}
            </div>
          ) : null}

          <div className="mt-4">
            <Tabs {...tabsProps} />
          </div>
        </Card>
      </div>
    </AntdApp>
  );
};
