/** AA 分摊：一行人出门，各自垫了几笔，最后按人头均摊结算 */

export interface AaMember {
  id: string;
  name: string;
}

export interface AaExpense {
  id: string;
  title: string;
  /** 保持输入原文，计算时再转成分 */
  amount: string;
  payerId: string;
  /** 这笔钱由谁分摊，空数组等同于全员 */
  participantIds: string[];
  /** 行程第几天，从 1 开始 */
  day: number;
}

/** 一位成员的结算明细，金额单位都是分 */
export interface MemberBalance {
  id: string;
  name: string;
  paid: number;
  share: number;
  /** 正数表示该收，负数表示该付 */
  balance: number;
}

export interface Transfer {
  fromId: string;
  fromName: string;
  toId: string;
  toName: string;
  amount: number;
}

export interface AaResult {
  total: number;
  perPerson: number;
  balances: MemberBalance[];
  transfers: Transfer[];
}

export const toCents = (raw: string): number => {
  const cleaned = raw.replace(/[^\d.-]/g, "");
  if (!cleaned) {
    return 0;
  }
  const value = Number(cleaned);
  return Number.isFinite(value) ? Math.round(value * 100) : 0;
};

/** 分转回带两位小数的字符串，避免浮点误差 */
export const formatMoney = (cents: number): string => {
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  const yuan = Math.floor(abs / 100);
  const rest = String(abs % 100).padStart(2, "0");
  return `${sign}${yuan}.${rest}`;
};

/** 工具自身的访问地址，导出的图片和 JSON 都会带上，方便别人自己再算一遍 */
export const getToolUrl = (): string => {
  return `${window.location.origin}/aa-split`;
};

/** 第 n 天对应的日期，按出行首日往后推，输出 M/D */
export const formatDayDate = (startDate: string, day: number): string => {
  const start = new Date(`${startDate}T00:00:00`);
  if (Number.isNaN(start.getTime())) {
    return "";
  }
  start.setDate(start.getDate() + day - 1);
  return `${start.getMonth() + 1}/${start.getDate()}`;
};

/** 消费分类只在统计层用名称推断，不改支出数据结构 */
export type ExpenseCategory = "交通" | "住宿" | "餐饮" | "门票" | "购物" | "其他";

export interface CategorySummary {
  key: ExpenseCategory;
  /** 分 */
  amount: number;
  /** 0..1 */
  ratio: number;
}

const CATEGORY_ORDER: ExpenseCategory[] = ["交通", "住宿", "餐饮", "门票", "购物", "其他"];

/** 命中顺序即优先级：先排具体场景，再排泛化的「饭」「买」，免得被抢词 */
const CATEGORY_KEYWORDS: { key: ExpenseCategory; words: string[] }[] = [
  { key: "门票", words: ["门票", "景区", "公园", "演出", "电影", "缆车", "索道", "温泉", "观光"] },
  { key: "住宿", words: ["住宿", "酒店", "民宿", "宾馆", "旅馆", "客栈", "青旅", "房费", "床位"] },
  {
    key: "交通",
    words: [
      "打车",
      "出租",
      "网约",
      "油费",
      "加油",
      "充电",
      "停车",
      "高速",
      "过路",
      "车费",
      "高铁",
      "火车",
      "动车",
      "地铁",
      "公交",
      "机票",
      "航班",
      "租车",
    ],
  },
  {
    key: "餐饮",
    words: [
      "早饭",
      "午饭",
      "晚饭",
      "夜宵",
      "早餐",
      "午餐",
      "晚餐",
      "外卖",
      "烧烤",
      "火锅",
      "小吃",
      "咖啡",
      "奶茶",
      "饮料",
      "水果",
      "零食",
      "饭",
      "餐",
      "酒",
    ],
  },
  { key: "购物", words: ["购物", "超市", "特产", "纪念品", "商场", "日用", "药店", "药"] },
];

/** 从支出名称猜分类，猜不出来就是「其他」 */
export const guessCategory = (title: string): ExpenseCategory => {
  const text = title.trim().toLowerCase();
  if (!text) {
    return "其他";
  }
  for (const group of CATEGORY_KEYWORDS) {
    // 同一组里长词优先，避免「门票」被「门」之类的短词抢先
    const hit = group.words
      .toSorted((a, b) => b.length - a.length)
      .some((word) => {
        return text.includes(word);
      });
    if (hit) {
      return group.key;
    }
  }
  return "其他";
};

/** 按分类汇总金额，只返回有金额的分类，按金额降序 */
export const summarizeCategories = (expenses: AaExpense[]): CategorySummary[] => {
  const amounts = new Map<ExpenseCategory, number>(CATEGORY_ORDER.map((key) => [key, 0]));
  let total = 0;
  expenses.forEach((expense) => {
    const cents = toCents(expense.amount);
    if (cents === 0) {
      return;
    }
    const key = guessCategory(expense.title);
    amounts.set(key, (amounts.get(key) ?? 0) + cents);
    total += cents;
  });
  return CATEGORY_ORDER.filter((key) => {
    return (amounts.get(key) ?? 0) > 0;
  })
    .map((key) => {
      const amount = amounts.get(key) ?? 0;
      return { key, amount, ratio: total > 0 ? amount / total : 0 };
    })
    .toSorted((a, b) => {
      return b.amount - a.amount;
    });
};

export const computeResult = (members: AaMember[], expenses: AaExpense[]): AaResult => {
  if (members.length === 0) {
    return { total: 0, perPerson: 0, balances: [], transfers: [] };
  }

  const paidById = new Map(members.map((member) => [member.id, 0]));
  // 单位是分，先按精确值累加，最后再统一处理取整留下的零头
  const sharedById = new Map(members.map((member) => [member.id, 0]));
  let total = 0;

  expenses.forEach((expense) => {
    const cents = toCents(expense.amount);
    if (cents === 0) {
      return;
    }
    total += cents;
    // 付款人可能还没选，这时只计入总额，不算到任何人头上
    if (paidById.has(expense.payerId)) {
      paidById.set(expense.payerId, (paidById.get(expense.payerId) ?? 0) + cents);
    }

    const picked = expense.participantIds.filter((id) => {
      return sharedById.has(id);
    });
    const participants = picked.length > 0 ? members.filter((member) => picked.includes(member.id)) : members;
    if (participants.length === 0) {
      return;
    }
    const part = cents / participants.length;
    participants.forEach((member) => {
      sharedById.set(member.id, (sharedById.get(member.id) ?? 0) + part);
    });
  });

  // 除不尽的零头不给排在前面的倒霉蛋，统一记在垫付最多的人头上
  const shares = members.map((member) => {
    return { id: member.id, cents: Math.floor(sharedById.get(member.id) ?? 0) };
  });
  let rest =
    total -
    shares.reduce((sum, item) => {
      return sum + item.cents;
    }, 0);
  const order = members
    .map((member, index) => {
      return { index, paid: paidById.get(member.id) ?? 0, exact: sharedById.get(member.id) ?? 0 };
    })
    .toSorted((a, b) => {
      return b.paid - a.paid || b.exact - a.exact || a.index - b.index;
    });
  for (let cursor = 0; rest > 0; cursor += 1) {
    shares[order[cursor % order.length].index].cents += 1;
    rest -= 1;
  }
  const finalSharedById = new Map(shares.map((item) => [item.id, item.cents]));

  const balances: MemberBalance[] = members.map((member) => {
    const paid = paidById.get(member.id) ?? 0;
    const share = finalSharedById.get(member.id) ?? 0;
    return { id: member.id, name: member.name, paid, share, balance: paid - share };
  });

  return {
    total,
    perPerson: Math.round(total / members.length),
    balances,
    transfers: settleUp(balances),
  };
};

/** 贪心配对：欠钱的直接转给该收的，笔数通常就是最少的那一组 */
const settleUp = (balances: MemberBalance[]): Transfer[] => {
  // 复制一份再排序，顺便把待结清的余额放到 left 上
  const debtors = balances
    .filter((item) => item.balance < 0)
    .map((item) => {
      return Object.assign({}, item, { left: -item.balance });
    })
    .toSorted((a, b) => {
      return b.left - a.left;
    });

  const creditors = balances
    .filter((item) => item.balance > 0)
    .map((item) => {
      return Object.assign({}, item, { left: item.balance });
    })
    .toSorted((a, b) => {
      return b.left - a.left;
    });

  const transfers: Transfer[] = [];
  let i = 0;
  let j = 0;

  while (i < debtors.length && j < creditors.length) {
    const amount = Math.min(debtors[i].left, creditors[j].left);
    if (amount > 0) {
      transfers.push({
        fromId: debtors[i].id,
        fromName: debtors[i].name,
        toId: creditors[j].id,
        toName: creditors[j].name,
        amount,
      });
    }
    debtors[i].left -= amount;
    creditors[j].left -= amount;
    if (debtors[i].left === 0) {
      i += 1;
    }
    if (creditors[j].left === 0) {
      j += 1;
    }
  }

  return transfers;
};
