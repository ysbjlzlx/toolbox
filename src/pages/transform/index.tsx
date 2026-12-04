import type { FC } from "react";
import { useEffect, useState } from "react";

import PageContainer from "@/components/PageContainer";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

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

export const Component: FC = () => {
  const [bitRateValue, setBitRateValue] = useState<string>("3000");
  const [bitRateUnit, setBitRateUnit] = useState<string>("Mbps");
  const [byteRateUnit, setByteRateUnit] = useState<string>("MiB/s");
  const [byteRateValue, setByteRateValue] = useState<number>(0);

  useEffect(() => {
    const bit = (Number.parseFloat(bitRateValue) || 0) * (bitRateFactors[bitRateUnit] ?? 1);
    setByteRateValue(bit / (byteRateFactors[byteRateUnit] ?? 8));
  }, [bitRateValue, bitRateUnit, byteRateUnit]);

  return (
    <PageContainer>
      <Card>
        <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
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
        </CardContent>
      </Card>
    </PageContainer>
  );
};
