export type PriceUnit = "g" | "kg" | "liang" | "jin" | "gongjin" | "ml" | "L" | "piece";

export interface PriceItem {
  id: string;
  name: string;
  /** 实付总价，促销后的金额 */
  price: string;
  /** 到手总量 */
  quantity: string;
  unit: PriceUnit;
}

/** 质量、体积、计数三类互不可比，比价必须分组进行 */
export type PriceDimension = "mass" | "volume" | "count";

interface UnitMeta {
  dimension: PriceDimension;
  /** 换算到基准单位（g / ml / 件）的系数 */
  factor: number;
}

export const UNIT_META: Record<PriceUnit, UnitMeta> = {
  g: { dimension: "mass", factor: 1 },
  kg: { dimension: "mass", factor: 1000 },
  /** 市两，1 两 = 50g */
  liang: { dimension: "mass", factor: 50 },
  /** 市斤，1 斤 = 500g */
  jin: { dimension: "mass", factor: 500 },
  /** 口语里的公斤，与 kg 等值，只是给市制分组一个入口 */
  gongjin: { dimension: "mass", factor: 1000 },
  L: { dimension: "volume", factor: 1000 },
  ml: { dimension: "volume", factor: 1 },
  piece: { dimension: "count", factor: 1 },
};

export const UNIT_GROUPS: { label: string; options: { label: string; value: PriceUnit }[] }[] = [
  {
    label: "公制重量",
    options: [
      { label: "g", value: "g" },
      { label: "kg", value: "kg" },
    ],
  },
  {
    label: "市制重量",
    options: [
      { label: "两", value: "liang" },
      { label: "斤", value: "jin" },
      { label: "公斤", value: "gongjin" },
    ],
  },
  {
    label: "体积",
    options: [
      { label: "ml", value: "ml" },
      { label: "L", value: "L" },
    ],
  },
  { label: "计数", options: [{ label: "件", value: "piece" }] },
];

/** 扁平列表，供 Select 回显当前单位文案 */
export const UNIT_OPTIONS = UNIT_GROUPS.flatMap((group) => {
  return group.options;
});

const UNIT_LABELS = Object.fromEntries(UNIT_OPTIONS.map((option) => [option.value, option.label])) as Record<
  PriceUnit,
  string
>;

/** 把 250*24、250x24 统一显示成 250×24 */
export const formatQuantityText = (raw: string) => {
  return raw.replace(/\s/g, "").replace(/[*xX]/g, "×");
};

interface DimensionMeta {
  label: string;
  /** 单价展示口径：质量与体积都按 100 计，计数按 1 计 */
  divisor: number;
  unitLabel: string;
}

export const DIMENSION_META: Record<PriceDimension, DimensionMeta> = {
  count: { divisor: 1, label: "按件比价", unitLabel: "件" },
  mass: { divisor: 100, label: "按重量比价", unitLabel: "100g" },
  volume: { divisor: 100, label: "按体积比价", unitLabel: "100ml" },
};

export interface NormalizedPrice {
  id: string;
  name: string;
  /** 用户填的规格描述，如 250×24 ml */
  spec: string;
  dimension: PriceDimension;
  totalPrice: number;
  /** 基准单位下的总量（g / ml / 件） */
  baseQuantity: number;
  /** 每 100g / 每 100ml / 每件的价格 */
  unitPrice: number;
}

/**
 * 数量支持写成乘法，如 250×24、250*24、250 x 24，等同于 6000。
 * 只接受由数字和乘号组成的表达式，出现其他字符即视为无效。
 */
export const parseQuantity = (raw: string) => {
  const normalized = raw.replace(/\s/g, "").replace(/[×xX]/g, "*");
  if (!normalized) {
    return Number.NaN;
  }

  const factors = normalized.split("*").map((part) => Number.parseFloat(part));
  if (factors.some((factor) => !Number.isFinite(factor) || factor <= 0)) {
    return Number.NaN;
  }

  return factors.reduce((total, factor) => total * factor, 1);
};

/**
 * 把一行输入折算成可比的单位价，价格或数量无效时返回 null。
 * 促销、赠品都体现在「实付总价 ÷ 到手总量」里，这里不再单独建模。
 */
export const normalizeItem = (item: PriceItem): NormalizedPrice | null => {
  const price = Number.parseFloat(item.price);
  const quantity = parseQuantity(item.quantity);
  const meta = UNIT_META[item.unit];

  if (!Number.isFinite(price) || !Number.isFinite(quantity) || price <= 0 || quantity <= 0 || !meta) {
    return null;
  }

  const baseQuantity = quantity * meta.factor;
  const step = DIMENSION_META[meta.dimension].divisor;

  return {
    baseQuantity,
    dimension: meta.dimension,
    id: item.id,
    name: item.name.trim(),
    spec: `${formatQuantityText(item.quantity)} ${UNIT_LABELS[item.unit]}`,
    totalPrice: price,
    unitPrice: price / (baseQuantity / step),
  };
};

/** 单价量级跨度大，统一保留 4 位有效数字再去掉尾零 */
export const formatUnitPrice = (value: number) => {
  if (!Number.isFinite(value) || value === 0) {
    return "0";
  }
  return Number(value.toPrecision(4)).toString();
};

export interface DimensionGroup {
  dimension: PriceDimension;
  /** 已按单位价升序，第一项即本组最划算 */
  rows: NormalizedPrice[];
}

export const DIMENSION_ORDER: PriceDimension[] = ["mass", "volume", "count"];

/** 把输入整理成三个互不可比的维度池，组内按单位价升序 */
export const groupByDimension = (items: PriceItem[]): DimensionGroup[] => {
  const buckets: Record<PriceDimension, NormalizedPrice[]> = { count: [], mass: [], volume: [] };

  for (const item of items) {
    const normalized = normalizeItem(item);
    if (normalized) {
      buckets[normalized.dimension].push(normalized);
    }
  }

  return DIMENSION_ORDER.map((dimension) => {
    return { dimension, rows: buckets[dimension].toSorted((a, b) => a.unitPrice - b.unitPrice) };
  }).filter((group) => group.rows.length > 0);
};

/** 一组比价的一句话摘要，用于历史列表：按重量最优：750g 装 2.387 元/100g */
export const summarizeGroups = (groups: DimensionGroup[]) => {
  return groups
    .map(({ dimension, rows }) => {
      const meta = DIMENSION_META[dimension];
      const best = rows[0];
      return `${meta.label.replace("比价", "")}最优 ${best.name || "未命名商品"} ${formatUnitPrice(best.unitPrice)} 元/${meta.unitLabel}`;
    })
    .join(" · ");
};
