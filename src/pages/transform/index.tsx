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
import { useLocalStorageState } from "ahooks";
import type { FC } from "react";
import { useMemo } from "react";

import { ToolPage, ToolPanel } from "@/components/ToolPage";

const bitRateUnitOptions = [
  { label: "bps (bit/s)", value: "bps" },
  { label: "Kbps (Kilo bit/s)", value: "Kbps" },
  { label: "Mbps (Mega bit/s)", value: "Mbps" },
  { label: "Gbps (Giga bit/s)", value: "Gbps" },
];

const byteRateUnitOptions = [
  { label: "B/s", value: "B/s" },
  { label: "KiB/s", value: "KiB/s" },
  { label: "MiB/s", value: "MiB/s" },
  { label: "GiB/s", value: "GiB/s" },
];

const bitRateFactors: Record<string, number> = {
  bps: 1,
  Kbps: 1000,
  Mbps: 1000 * 1000,
  Gbps: 1000 * 1000 * 1000,
};

const byteRateFactors: Record<string, number> = {
  "B/s": 8,
  "KiB/s": 8 * 1024,
  "MiB/s": 8 * 1024 * 1024,
  "GiB/s": 8 * 1024 * 1024 * 1024,
};

const pressureUnitOptions = [
  { label: "bar", value: "bar" },
  { label: "psi", value: "psi" },
  { label: "kPa", value: "kPa" },
  { label: "MPa", value: "MPa" },
];

/** 各单位对应的帕斯卡值，换算时都先归一到 Pa */
const pressureFactors: Record<string, number> = {
  bar: 100_000,
  kPa: 1000,
  MPa: 1_000_000,
  psi: 6894.757_293_168,
};

/** 气压各单位量级差别大，统一取 6 位有效数字再去掉尾零 */
const formatPressure = (value: number) => {
  if (!Number.isFinite(value) || value === 0) {
    return "0";
  }
  return Number(value.toPrecision(6)).toString();
};

export const Component: FC = () => {
  // 记住上次的数值与单位，刷新不用重填
  const [bitRateValue, setBitRateValue] = useLocalStorageState<string>("transform:bitRateValue", {
    defaultValue: "3000",
  });
  const [bitRateUnit, setBitRateUnit] = useLocalStorageState<string>("transform:bitRateUnit", {
    defaultValue: "Mbps",
  });
  const [byteRateUnit, setByteRateUnit] = useLocalStorageState<string>("transform:byteRateUnit", {
    defaultValue: "MiB/s",
  });
  const [pressureValue, setPressureValue] = useLocalStorageState<string>("transform:pressureValue", {
    defaultValue: "1.01",
  });
  const [pressureUnit, setPressureUnit] = useLocalStorageState<string>("transform:pressureUnit", {
    defaultValue: "bar",
  });

  const byteRateValue = useMemo(() => {
    const bit = (Number.parseFloat(bitRateValue) || 0) * (bitRateFactors[bitRateUnit] ?? 1);
    return bit / (byteRateFactors[byteRateUnit] ?? 8);
  }, [bitRateValue, bitRateUnit, byteRateUnit]);

  const pressureInPa = (Number.parseFloat(pressureValue) || 0) * (pressureFactors[pressureUnit] ?? 1);

  return (
    <ToolPage title="单位换算" description="网络速率与气压单位换算，支持 bps、B/s、bar、psi、kPa、MPa">
      <ToolPanel title="宽带与下载速度">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="bit-rate">宽带大小</FieldLabel>
            <div className="flex gap-2">
              <Input
                id="bit-rate"
                type="number"
                value={bitRateValue}
                onChange={(event) => setBitRateValue(event.target.value)}
              />
              <Select
                items={bitRateUnitOptions}
                value={bitRateUnit}
                onValueChange={(value) => setBitRateUnit(value ?? "Mbps")}
              >
                <SelectTrigger className="w-44 shrink-0">
                  <SelectValue placeholder="单位" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {bitRateUnitOptions.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <FieldDescription>运营商标称的带宽，十进制换算</FieldDescription>
          </Field>

          <Field>
            <FieldLabel htmlFor="byte-rate">下载速度</FieldLabel>
            <div className="flex gap-2">
              <Input id="byte-rate" readOnly value={byteRateValue.toFixed(2)} className="tabular-nums" />
              <Select
                items={byteRateUnitOptions}
                value={byteRateUnit}
                onValueChange={(value) => setByteRateUnit(value ?? "MiB/s")}
              >
                <SelectTrigger className="w-32 shrink-0">
                  <SelectValue placeholder="单位" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {byteRateUnitOptions.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <FieldDescription>1 字节 = 8 bit，二进制换算</FieldDescription>
          </Field>
        </div>
      </ToolPanel>

      <ToolPanel title="气压">
        <div className="flex flex-col gap-4">
          <Field className="md:max-w-md">
            <FieldLabel htmlFor="pressure">气压</FieldLabel>
            <div className="flex gap-2">
              <Input
                id="pressure"
                type="number"
                value={pressureValue}
                onChange={(event) => setPressureValue(event.target.value)}
              />
              <Select
                items={pressureUnitOptions}
                value={pressureUnit}
                onValueChange={(value) => setPressureUnit(value ?? "hPa")}
              >
                <SelectTrigger className="w-40 shrink-0" aria-label="气压单位">
                  <SelectValue placeholder="单位" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {pressureUnitOptions.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <FieldDescription>标准大气压约 1.01 bar，海拔越高读数越低</FieldDescription>
          </Field>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {pressureUnitOptions
              .filter((item) => item.value !== pressureUnit)
              .map((item) => (
                <Field key={item.value}>
                  <FieldLabel htmlFor={`pressure-${item.value}`}>{item.label}</FieldLabel>
                  <Input
                    id={`pressure-${item.value}`}
                    readOnly
                    className="tabular-nums"
                    value={formatPressure(pressureInPa / pressureFactors[item.value])}
                  />
                </Field>
              ))}
          </div>
        </div>
      </ToolPanel>
    </ToolPage>
  );
};
