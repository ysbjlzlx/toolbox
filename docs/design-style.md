# Toolbox 视觉风格规范（学习 multica.ai）

参考来源：[multica-ai/multica](https://github.com/multica-ai/multica) 的
`apps/web/app/landing.css`（营销页设计语言）与 `packages/ui/styles/tokens.css`（产品 token）。
本文件是 Toolbox 后续页面的设计基线：**黑白极简、细线分隔、胶囊按钮、常规字重的大标题**。

原则一句话：层级靠「尺寸、字距、墨色深浅、细线」表达，不靠加粗、彩色和阴影。

---

## 1. 颜色

只有黑白和 zinc 系灰，用 OKLCH 定义。界面零品牌色；彩色只允许出现在
「内容本身有颜色」的地方（导出的图片、图表数据色、状态徽标），且要克制。

| 角色           | 值                           | 用途                               |
| -------------- | ---------------------------- | ---------------------------------- |
| canvas（画布） | `oklch(0.988 0 0)`           | 页面底色                           |
| surface（面）  | `oklch(1 0 0)`               | 卡片、输入区、弹层                 |
| sunken（下沉） | `oklch(0.964 0.0013 286.4)`  | 产品面板底、代码块底、hover 前置灰 |
| hover          | `oklch(0.945 0.003 286.3)`   | 行/项 hover                        |
| ink（主墨）    | `oklch(0.141 0.005 285.823)` | 标题、正文                         |
| ink-secondary  | `oklch(0.37 0.013 285.805)`  | 次级正文                           |
| muted          | `oklch(0.505 0.016 285.938)` | 说明文字的下限（再浅就不可读）     |
| faint          | `oklch(0.606 0.016 285.938)` | 仅装饰：分隔符、禁用图标、占位符   |
| line           | `oklch(0.925 0.004 286.32)`  | 边框、分隔线                       |
| line-strong    | `oklch(0.871 0.006 286.286)` | 需要强调的线、导轨交点             |
| rule           | `oklch(0.953 0.003 286.32)`  | 页面级细线导轨（比 line 更浅）     |
| inverse        | `oklch(0.141 0.005 285.823)` | 主按钮底（近黑）                   |
| inverse-ink    | `oklch(0.985 0 0)`           | 主按钮文字                         |

硬规则：

- **禁止用 `opacity` 把文字变淡**来造层级，用上面的实色墨阶。
- `muted` 是可读文字的底线；`faint` 不允许承载需要阅读的内容。
- 焦点环用墨色（ink），不用蓝色。

## 2. 字体与字号

一个无衬线家族（Inter + 系统中文字体链）走全站，代码用等宽。
**标题一律 `font-weight: 400`**，层级来自尺寸、行高、负字距。

```css
--font-sans:
  "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC",
  sans-serif;
--font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
```

产品 UI 字号收敛为固定档位（按用途命名，禁止任意值 / 半像素）：

| 档         | 尺寸/行高 | 用途                           |
| ---------- | --------- | ------------------------------ |
| micro      | 11/15     | 计数、徽标、时间戳             |
| caption    | 12/16     | chip、快捷键提示、字段辅助说明 |
| label      | 13/18     | 元信息、表头、活动条目         |
| body       | 14/20     | 界面正文（主力档）             |
| title-sm   | 16/24     | 小标题                         |
| title      | 18/28     | 区块标题                       |
| title-lg   | 20/28     | 卡片、对话框标题               |
| display-sm | 24/32     | 页面标题                       |
| display    | 36/40     | 首屏大数字、空状态标题         |

营销/落地类页面（首页）另走一条 fluid 阶梯，用 `clamp`：

```css
--text-site-display: clamp(2.5rem, 1.9rem + 2.6vw, 4rem); /* lh 1, ls -0.03em */
--text-site-heading: clamp(2rem, 1.8rem + 0.9vw, 2.5rem); /* lh 1.05, ls -0.03em */
--text-site-title: clamp(1.5rem, 1.3rem + 0.9vw, 2rem); /* lh 1.2, ls -0.02em */
--text-site-body: 1rem; /* lh 1.4 */
```

mono 眉标（eyebrow）：12px、大写、`letter-spacing: 0.08em`，放在区块标题上方
（例：`FAQ`、`最新 · 12月4日`）。中文眉标不必大写，保留字距即可。

## 3. 布局与间距

- 内容容器：桌面 `max-width: min(80rem, 100% - 10vw)`；工具页沿用
  `PageContainer` 的 narrow / default / wide / full，不改容器体系。
- 结构间距（跨页必须一致的量）用角色 token，组件内部小间隙用 Tailwind 4px 刻度：

```css
--site-gutter: 1.25rem; /* ≥1024px 时 3.75rem */
--site-section: 4.5rem; /* ≥1024px 时 7rem，区块上下留白 */
--site-block: 2.5rem; /* 标题到内容 */
--site-stack: 0.5rem; /* 同组元素纵向堆叠 */
--site-grid-row: 3rem; /* ≥1024px 时 3.75rem */
--site-grid-col: 1.25rem; /* ≥1024px 时 2rem */
```

- **留白要大**：区块之间宁可用 7rem 也不用卡片阴影去分隔。
- 分隔靠 1px 细线（line / rule），不靠 elevation。
- 首页类长页面可加「导轨」：内容区左右各一条 1px 竖线贯穿整页，
  每个区块顶部横线与导轨相交处放一个 5px 小方点（line-strong 色）。
  实现参考 multica 的 `.site-rails`（`::before` 画线 + section 伪元素画点）。
- 日期/版本/清单类内容用**细线分隔的表格行**，不要堆卡片。

## 4. 圆角、阴影、动效

圆角按尺寸分档，不是一个值走天下：

| 角色                  | 值                                           |
| --------------------- | -------------------------------------------- |
| control（按钮、输入） | `9999px`（胶囊）；工具页内紧凑控件可用 `6px` |
| inner（内层小块）     | `6px`                                        |
| card（卡片）          | `12px`                                       |
| panel（大面板）       | `16px`                                       |

阴影只有两层，且极轻（slate 色基，不是纯黑）：

```css
--shadow-float: 0 1px 2px rgb(15 23 42 / 0.04), 0 6px 16px -6px rgb(15 23 42 / 0.08);
--shadow-menu: 0 2px 6px -2px rgb(15 23 42 / 0.06), 0 16px 40px -12px rgb(15 23 42 / 0.16);
```

- 普通卡片**不加阴影**，只留 1px border；浮层/菜单才用 shadow-menu。
- 动效要短：弹层进出 100ms（`cubic-bezier(0.23, 1, 0.32, 1)` 进 / ease 出），
  折叠展开 220ms ease。不做花哨的入场动画。

## 5. 组件规则

- **按钮**：主按钮近黑填充 + 白字胶囊；次按钮白底 + 1px line 描边胶囊；
  ghost 无底无边。高度阶梯 24 / 28 / 32 / 36px。
- **产品面板**（工具页的输入/结果区）：放进 sunken 灰底圆角 panel，
  面板内部才是 surface 白；页面本身保持 canvas 白。这是页面唯一「重」的视觉。
- **卡片**：surface 白 + 1px line 边 + 12px 圆角，无阴影。
- **眉标 + 大标题 + 一行副文案**是标准区块头，副文案用 muted。
  仅用于首页/落地类页面；工具页的页名与介绍由顶栏承担，页面内**不做大标题页头**，
  直接从内容区块开始，区块标题下可带一行 xs 号 muted 说明。
- 图标统一 1.5 描边，16/18px，颜色随文字墨阶。
- 空状态：居中、display 档标题（400 字重）、muted 一句说明、一个主按钮。

## 6. 工程纪律（比视觉本身更重要）

1. **token 先行**：颜色/字号/间距/圆角先立成 CSS 变量，组件只引用语义角色
   （`bg-canvas`、`text-ink`、`py-section`），不写裸值。全站换风格只动 token 文件。
2. **字号不许长草**：新页面只能用第 2 节的档位；想加新档位先改本文件。
3. `src/components/ui/**` 是 shadcn 生成物不手改；外观调整走调用处 props、
   `src/globals.css` 的变量覆盖，或外包一层组件（项目 AGENTS.md 硬规则）。
4. 类名顺序交给 oxfmt（sortTailwindcss），不手动重排。

## 7. 与现有 globals.css 的对接

Toolbox 已有一套 shadcn 中性灰 token，与本规范同色系、值略有出入。
对接方式：在 `src/globals.css` 的 `:root` 里把对应变量替换为本文件的值即可，
不需要另起一套并行 token：

| 现有变量               | 替换为                               |
| ---------------------- | ------------------------------------ |
| `--background`         | canvas `oklch(0.988 0 0)`            |
| `--card` / `--popover` | surface `oklch(1 0 0)`（不变）       |
| `--foreground`         | ink `oklch(0.141 0.005 285.823)`     |
| `--muted`              | sunken `oklch(0.964 0.0013 286.4)`   |
| `--muted-foreground`   | muted `oklch(0.505 0.016 285.938)`   |
| `--border` / `--input` | line `oklch(0.925 0.004 286.32)`     |
| `--primary`            | inverse `oklch(0.141 0.005 285.823)` |
| `--ring`               | ink（焦点环用墨色）                  |

需要新增的语义 token（追加，不覆盖 shadcn 原有键）：
`--ink-secondary`、`--faint`、`--rule`、`--line-strong`、
`--shadow-float`、`--shadow-menu`，以及第 3 节的结构间距。

暗色模式：本规范以浅色为基线（multica 营销页是 light-only）。
暗色沿用现有 `.dark` 变量体系，映射同样的角色关系即可，不引入彩色。
