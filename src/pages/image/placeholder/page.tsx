import { colors, culori } from "@repo/colors/tailwindcss";
import type { ColorPickerProps, TabsProps } from "antd";
import { Card, ColorPicker, Tabs } from "antd";
import { values } from "es-toolkit/compat";
import { type FC, useEffect, useMemo, useState } from "react";
import type { PlaceholderConfig } from "@/components/placeholder";
import DummyImage from "@/components/placeholder/DummyImage.tsx";
import HrefLuImage from "@/components/placeholder/HrefLuImage.tsx";
import LocalImage from "@/components/placeholder/LocalImage.tsx";
import PlaceholderImage from "@/components/placeholder/PlaceholderImage.tsx";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const defaultValues = {
  width: 480,
  height: 320,
  suffix: ".png",
  bgColor: "#083344",
  textColor: "#9CA3AF",
  text: "Placeholder",
};

const suffixOptions = [
  { label: ".png", value: ".png" },
  { label: ".jpg", value: ".jpg" },
  { label: ".gif", value: ".gif" },
];

export const Component: FC = () => {
  const [width, setWidth] = useState<string>("480");
  const [height, setHeight] = useState<string>("320");
  const [suffix, setSuffix] = useState<string | null>(".png");
  const [bgColor, setBgColor] = useState<string>("#083344");
  const [textColor, setTextColor] = useState<string>("#9CA3AF");
  const [placeholder, setPlaceholder] = useState<string>("Placeholder");
  const [placeholderConfig, setPlaceholderConfig] = useState<PlaceholderConfig>(defaultValues);

  useEffect(() => {
    const config = { ...defaultValues } && {
      width,
      height,
      suffix,
      bgColor,
      textColor,
      text: placeholder,
    };
    console.log(config);
    setPlaceholderConfig(config);
  }, [width, height, suffix, bgColor, textColor, placeholder]);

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
    defaultActiveKey: "LocalImage",
    items: [
      {
        key: "LocalImage",
        label: "Local",
        children: <LocalImage {...placeholderConfig} />,
      },
      {
        key: "HrefLuImage",
        label: "iph.href.lu",
        children: <HrefLuImage {...placeholderConfig} />,
      },
      {
        key: "PlaceholderImage",
        label: "via.placeholder.com",
        children: <PlaceholderImage {...placeholderConfig} />,
      },
      {
        key: "DummyImage",
        label: "dummyimage.com",
        children: <DummyImage {...placeholderConfig} />,
      },
    ],
  };
  return (
    <div className="mx-auto max-w-screen-lg p-4">
      <Card>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          <Field>
            <FieldLabel htmlFor="width">宽度</FieldLabel>
            <Input id="width" type="number" min={1} value={width} onChange={(e) => setWidth(e.target.value)} />
          </Field>
          <Field>
            <FieldLabel htmlFor="height">高度</FieldLabel>
            <Input id="height" type="number" min={1} value={height} onChange={(e) => setHeight(e.target.value)} />
          </Field>
          <Field>
            <FieldLabel>后缀名</FieldLabel>
            <Select items={suffixOptions} value={suffix} onValueChange={(val) => setSuffix(val)}>
              <SelectTrigger>
                <SelectValue placeholder="后缀名" />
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
            <InputGroup>
              <InputGroupInput value={bgColor} onChange={(e) => setBgColor(e.target.value)} />
              <InputGroupAddon>
                <ColorPicker
                  value={bgColor}
                  onChange={(color) => {
                    setBgColor(color.toHexString());
                  }}
                  presets={colorPresets}
                />
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <Field>
            <FieldLabel>文本颜色</FieldLabel>
            <InputGroup>
              <InputGroupInput value={textColor} onChange={(e) => setTextColor(e.target.value)} />
              <InputGroupAddon>
                <ColorPicker
                  value={textColor}
                  onChange={(color) => {
                    setTextColor(color.toHexString());
                  }}
                  presets={colorPresets}
                />
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="placeholder">文本</FieldLabel>
            <Input id="placeholder" type="text" value={placeholder} onChange={(e) => setPlaceholder(e.target.value)} />
          </Field>
        </div>
        <div>
          <Tabs {...tabsProps} />
        </div>
      </Card>
    </div>
  );
};
