import type { AaExpense, AaMember, AaResult } from "@/utils/aa-split.ts";
import { formatDayDate, formatMoney, getToolUrl, summarizeCategories, toCents } from "@/utils/aa-split.ts";

const WIDTH = 720;
const PADDING = 32;
const SCALE = 2;

const COLORS = {
  text: "#0f172a",
  muted: "#71717a",
  line: "#e4e4e7",
  surface: "#f4f4f5",
  receive: "#15803d",
  pay: "#dc2626",
};

const FONT = `-apple-system, "PingFang SC", "Helvetica Neue", "Microsoft YaHei", sans-serif`;

const setFont = (ctx: CanvasRenderingContext2D, size: number, weight = 400) => {
  ctx.font = `${weight} ${size}px ${FONT}`;
};

/** 名字太长时截断，避免画到金额上 */
const clipText = (ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string => {
  if (ctx.measureText(text).width <= maxWidth) {
    return text;
  }
  let result = text;
  while (result.length > 1 && ctx.measureText(`${result}…`).width > maxWidth) {
    result = result.slice(0, -1);
  }
  return `${result}…`;
};

/** 一笔支出的参与人描述：全员 / 具体几个人 */
const describeParticipants = (expense: AaExpense, members: AaMember[]): string => {
  const picked = expense.participantIds.filter((id) => {
    return members.some((member) => member.id === id);
  });
  if (picked.length === 0 || picked.length === members.length) {
    return "全员分摊";
  }
  const names = members
    .filter((member) => picked.includes(member.id))
    .map((member) => member.name || "未命名")
    .join("、");
  return `${names} ${picked.length} 人分摊`;
};

export const renderResultImage = (
  result: AaResult,
  members: AaMember[],
  expenses: AaExpense[],
  tripDate?: string,
): HTMLCanvasElement => {
  const validExpenses = expenses.filter((expense) => {
    return toCents(expense.amount) > 0;
  });

  // 明细按天分组，只画真的有支出的天
  const dayGroups = new Map<number, AaExpense[]>();
  validExpenses.forEach((expense) => {
    const day = expense.day >= 1 ? expense.day : 1;
    const list = dayGroups.get(day) ?? [];
    list.push(expense);
    dayGroups.set(day, list);
  });
  const sortedDays = [...dayGroups.entries()].toSorted((a, b) => a[0] - b[0]);

  // 消费构成：按项目名称归类统计，没有金额的分类不画
  const categories = summarizeCategories(validExpenses);

  const rowHeight = 46;
  const expenseRowHeight = 42;
  const dayTitleHeight = 26;
  const totalHeight = 64 + 16;
  const categoryRowHeight = 22;
  const categoryHeight = categories.length > 0 ? 30 + categories.length * categoryRowHeight + 12 : 0;
  const transferHeight = result.transfers.length > 0 ? 24 + result.transfers.length * 30 + 8 : 0;
  const expenseHeight =
    validExpenses.length > 0
      ? 30 + sortedDays.length * dayTitleHeight + validExpenses.length * expenseRowHeight + 12
      : 0;
  const height =
    PADDING * 2 +
    30 +
    24 +
    20 +
    1 +
    16 +
    expenseHeight +
    totalHeight +
    result.balances.length * rowHeight +
    16 +
    categoryHeight +
    transferHeight +
    26;

  const canvas = document.createElement("canvas");
  canvas.width = WIDTH * SCALE;
  canvas.height = height * SCALE;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return canvas;
  }
  ctx.scale(SCALE, SCALE);

  // 白底，避免导出成透明图在聊天里发出去看不见
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, WIDTH, height);

  let y = PADDING + 22;
  ctx.fillStyle = COLORS.text;
  setFont(ctx, 20, 600);
  ctx.fillText("AA 分摊结算", PADDING, y);

  y += 24;
  ctx.fillStyle = COLORS.muted;
  setFont(ctx, 12);
  const date = tripDate ? tripDate.replaceAll("-", "/") : new Date().toLocaleDateString("zh-CN");
  ctx.fillText(`${date} · ${members.length} 人`, PADDING, y);

  y += 18;
  ctx.strokeStyle = COLORS.line;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(PADDING, y);
  ctx.lineTo(WIDTH - PADDING, y);
  ctx.stroke();

  y += 16;

  // 支出明细：按天分组，每组一个小标题，组内每笔一行
  if (validExpenses.length > 0) {
    ctx.fillStyle = COLORS.text;
    setFont(ctx, 13, 600);
    ctx.fillText("支出明细", PADDING, y + 10);
    y += 30;

    sortedDays.forEach(([day, list]) => {
      ctx.fillStyle = COLORS.text;
      setFont(ctx, 11, 600);
      const dayLabel = tripDate ? `Day ${day} · ${formatDayDate(tripDate, day)}` : `Day ${day}`;
      ctx.fillText(dayLabel, PADDING, y + 12);
      y += dayTitleHeight;

      list.forEach((expense) => {
        const payer = members.find((member) => member.id === expense.payerId);
        const title = expense.title.trim() || "未命名支出";

        setFont(ctx, 13, 500);
        ctx.fillStyle = COLORS.text;
        ctx.fillText(clipText(ctx, title, 420), PADDING + 8, y + 12);

        ctx.textAlign = "right";
        setFont(ctx, 13, 600);
        ctx.fillText(`${formatMoney(toCents(expense.amount))} 元`, WIDTH - PADDING, y + 12);
        ctx.textAlign = "left";

        setFont(ctx, 10);
        ctx.fillStyle = COLORS.muted;
        ctx.fillText(
          `垫付 ${payer?.name || "未指定"} · ${describeParticipants(expense, members)}`,
          PADDING + 8,
          y + 28,
        );

        y += expenseRowHeight;
        ctx.strokeStyle = COLORS.line;
        ctx.beginPath();
        ctx.moveTo(PADDING, y - 6);
        ctx.lineTo(WIDTH - PADDING, y - 6);
        ctx.stroke();
      });
    });

    y += 12;
  }

  // 支出总额：明细先看完，再看总数和人均
  ctx.fillStyle = COLORS.surface;
  ctx.fillRect(PADDING, y, WIDTH - PADDING * 2, 64);

  const totalCenterY = y + 32;

  ctx.textAlign = "left";
  ctx.fillStyle = COLORS.muted;
  setFont(ctx, 11);
  ctx.fillText("支出总额", PADDING + 16, totalCenterY - 8);

  ctx.fillStyle = COLORS.text;
  setFont(ctx, 22, 600);
  ctx.fillText(`${formatMoney(result.total)} 元`, PADDING + 16, totalCenterY + 16);

  ctx.textAlign = "right";
  ctx.fillStyle = COLORS.muted;
  setFont(ctx, 11);
  ctx.fillText("人均", WIDTH - PADDING - 16, totalCenterY - 8);
  ctx.fillStyle = COLORS.text;
  setFont(ctx, 14, 600);
  ctx.fillText(`${formatMoney(result.perPerson)} 元`, WIDTH - PADDING - 16, totalCenterY + 15);

  ctx.textAlign = "left";
  y += totalHeight;

  // 每人金额：垫了多少、该摊多少、最后谁给谁钱
  result.balances.forEach((item, index) => {
    const top = y + index * rowHeight;
    ctx.fillStyle = index % 2 === 0 ? COLORS.surface : "#ffffff";
    ctx.fillRect(PADDING, top, WIDTH - PADDING * 2, rowHeight);

    const centerY = top + rowHeight / 2 + 5;
    const amountX = WIDTH - PADDING - 16;

    ctx.textAlign = "right";
    ctx.fillStyle = item.balance > 0 ? COLORS.receive : item.balance < 0 ? COLORS.pay : COLORS.muted;
    setFont(ctx, 14, 600);
    const tag = item.balance > 0 ? "应收" : item.balance < 0 ? "应付" : "已平";
    const value = item.balance === 0 ? "" : ` ${formatMoney(Math.abs(item.balance))}`;
    ctx.fillText(`${tag}${value}`, amountX, centerY);

    ctx.fillStyle = COLORS.muted;
    setFont(ctx, 11);
    ctx.fillText(`垫付 ${formatMoney(item.paid)} · 应摊 ${formatMoney(item.share)}`, amountX - 120, centerY);

    ctx.textAlign = "left";
    ctx.fillStyle = COLORS.text;
    setFont(ctx, 14, 500);
    ctx.fillText(clipText(ctx, item.name || "未命名", 180), PADDING + 16, centerY);
  });

  y += result.balances.length * rowHeight + 16;
  ctx.textAlign = "left";

  // 消费构成：一条横向比例条，右侧是金额和占比
  if (categories.length > 0) {
    ctx.fillStyle = COLORS.text;
    setFont(ctx, 13, 600);
    ctx.fillText("消费构成", PADDING, y + 10);
    y += 30;

    const barX = PADDING + 44;
    const barWidth = 380;
    categories.forEach((item) => {
      ctx.textAlign = "left";
      ctx.fillStyle = COLORS.muted;
      setFont(ctx, 11);
      ctx.fillText(item.key, PADDING, y + 11);

      ctx.fillStyle = COLORS.line;
      ctx.fillRect(barX, y + 3, barWidth, 8);
      ctx.fillStyle = "#52525b";
      ctx.fillRect(barX, y + 3, Math.max(item.ratio * barWidth, 6), 8);

      ctx.textAlign = "right";
      ctx.fillStyle = COLORS.text;
      setFont(ctx, 11, 500);
      ctx.fillText(`${formatMoney(item.amount)} 元`, WIDTH - PADDING - 44, y + 11);
      ctx.fillStyle = COLORS.muted;
      setFont(ctx, 10);
      ctx.fillText(`${Math.round(item.ratio * 100)}%`, WIDTH - PADDING, y + 11);
      y += categoryRowHeight;
    });

    y += 12;
    ctx.textAlign = "left";
  }

  if (result.transfers.length > 0) {
    ctx.fillStyle = COLORS.text;
    setFont(ctx, 13, 600);
    ctx.fillText("转账方案", PADDING, y + 14);
    y += 30;

    result.transfers.forEach((item) => {
      ctx.fillStyle = COLORS.text;
      setFont(ctx, 13);
      ctx.fillText(`${item.fromName || "未命名"} → ${item.toName || "未命名"}`, PADDING, y + 10);
      ctx.textAlign = "right";
      ctx.fillStyle = COLORS.muted;
      ctx.fillText(`${formatMoney(item.amount)} 元`, WIDTH - PADDING, y + 10);
      ctx.textAlign = "left";
      y += 30;
    });
  }

  ctx.fillStyle = COLORS.muted;
  setFont(ctx, 10);
  const footer = `由 Toolbox AA 分摊生成 · ${getToolUrl()}`;
  ctx.fillText(clipText(ctx, footer, WIDTH - PADDING * 2), PADDING, height - 16);

  return canvas;
};

/** 生成 PNG 并触发下载，文件名带上日期方便回看 */
export const downloadResultImage = (
  result: AaResult,
  members: AaMember[],
  expenses: AaExpense[],
  tripDate?: string,
  fileLabel?: string,
): void => {
  const canvas = renderResultImage(result, members, expenses, tripDate);
  canvas.toBlob((blob) => {
    if (!blob) {
      return;
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const stamp = tripDate ?? new Date().toISOString().slice(0, 10);
    link.href = url;
    // 有行程名就用「行程名-日期」，否则退回日期
    link.download = `${fileLabel || `AA分摊-${stamp}`}.png`;
    link.click();
    URL.revokeObjectURL(url);
  }, "image/png");
};
