# 从 antd 迁移到 shadcn/ui

目标：UI 层只保留 shadcn/ui + Tailwind，antd 作为待拆除的过渡依赖，最终从 `package.json` 移除。

## 一、`src/components/ui` 目录约定

1. `ui/` 只放 `pnpm dlx shadcn@latest add <组件>` 产出的原始代码，**不做手改**。
2. 需要不同的外观或行为，按以下优先级处理：
   - 传 `className`、`size`、`variant` 等 props；
   - 调整 `src/globals.css` 里的 CSS 变量（`--radius`、`--radius-*`、配色、字体）；
   - 在外层写业务包裹组件（放在 `src/components/`），不修改 `ui/` 里的文件。
3. 官方组件确实有缺陷时：
   - 先考虑升级或重新拉取能否解决；
   - 仍无法解决，则把该组件从 `ui/` 复制到 `src/components/` 下自维护并重命名，`ui/` 内保留官方版本。
4. 视觉不要求和迁移前一致，以 shadcn 官方默认（尺寸、间距、圆角）为准，避免为了复刻 antd 密度写覆盖样式。

### 当前主题调整记录

- `--radius: 0.5rem`；`--radius-4xl` 从 `calc(var(--radius) * 2.6)` 覆盖为 `0.5rem`。原因是 maia 预设把 `rounded-4xl` 用在 `input`/`button`/`select`/`tabs` 上，原值 26px 会让输入框呈胶囊形。
- 如需整体更换设计语言，改 `components.json` 的 `style`（当前 `base-maia`）并重新拉取组件，而不是手改 class。

## 二、组件映射

| antd                                       | 替代方案                                                  |
| ------------------------------------------ | --------------------------------------------------------- |
| `Card` / `Button` / `Input` / `Checkbox`   | shadcn 同名组件（已安装）                                 |
| `Space`                                    | `flex gap-*`                                              |
| `Divider`                                  | `Separator`                                               |
| `Typography`                               | 原生标签 + `text-muted-foreground`                        |
| `Spin`                                     | `Loading` / `Skeleton`                                    |
| `Segmented`                                | `Tabs` 或 `ToggleGroup`                                   |
| `InputNumber`                              | `Input type="number"`                                     |
| `Select` / `Tabs` / `Tooltip` / `Dropdown` | `select` / `tabs` / `tooltip` / `dropdown-menu`（已安装） |
| `Select`（可搜索，如语言选择）             | `combobox`（已安装）                                      |
| `Alert`                                    | `border` + `text-destructive` 的内联提示                  |
| `Form`                                     | 受控 state + `Field`                                      |
| `QRCode`                                   | `qrcode.react`                                            |
| `Slider`                                   | 原生 `input[type=range]` + 自绘刻度                       |
| `Table`                                    | TanStack Table                                            |
| `Upload`                                   | 原生 `input[type=file]` + 拖拽区                          |

## 三、阶段与验收

每阶段独立提交，提交前跑 `pnpm exec oxfmt --write <改动文件>`、`pnpm exec tsc -b`、`pnpm exec vite build`。

### 阶段 0：地基

- [x] `globals.css` 调整 `--radius` 与 `--radius-4xl`（仅改 CSS 变量，不动组件）
- [x] ~~biome 增加 `noRestrictedImports`，禁止新代码 import `antd`，存量文件进白名单~~（antd 已完全移除，该守卫不再需要）

### 阶段 1：公共组件（已完成）

- [x] `CopyTextButton`：antd `Button` + `App.useApp()` → shadcn `Button` + `useCopyToClipboard`，复制后 2 秒显示「已复制」；顺带修复原先缺失 `<App>` 导致复制提示不生效的问题
- [x] `InputCopyable`：`Space.Compact` → `InputGroup`
- [x] `Loading`：`Spin` → `Skeleton`
- [x] `NotFound`：`Typography` → 原生标签 + 返回首页链接
- [x] `TextResultBox`：antd `Card` + `TextArea` → `Card` + `textarea`，字符数改为右下角统计
- [x] `monaco-editor/LanguageSelect`：antd `Select`（showSearch）→ 官方 `combobox`（`dlx add combobox`，未改动其他 ui 文件）

验收：`grep -r 'from "antd"' src/components` 无结果。

### 阶段 2：轻页面

进度：`base64`、`code/conversion`、`generator/id`、`string` 已完成（Tabs 替 Segmented，Select 替 antd Select）；`timestamp`、`url`、`transform`、`writer`、`hash` 已完成（InputGroup / Textarea / Field + Input + Select 替 Space.Compact / InputNumber）；`json/json-formatter`、`markdown/mdx-editor` 已完成（Divider 改分隔线、antd Button 改 shadcn Button）；`tiptap` 已完成（工具栏 antd Button/Tooltip/Dropdown 改 shadcn Button + Tooltip + DropdownMenu，H4–H6 收进下拉，复制 HTML 改剪贴板）；`json/json-editor` 已完成（antd 可编辑 Tabs 改 shadcn Tabs + 自定义关闭/新增按钮，移除隐藏未启用的上传/下载下拉菜单）；`code/formatter` 已完成（antd Form/Select/Checkbox 改 Field + shadcn Select + Checkbox）；`json/excel` 已完成（antd Table 改 TanStack Table v9 原生 API（tableFeatures + useTable + table.FlexRender）+ shadcn Table，Upload 改原生 file input，Tabs/Select/Alert 改 shadcn 组件；CSV 按 UTF-8 文本解析修复中文乱码）；`image/qrcode`、`totp/TotpCard` 已完成（antd QRCode 改 qrcode.react 的 QRCodeCanvas / QRCodeSVG）；`password/shared` 的 antd Slider 改用 shadcn Slider（marks 用绝对定位自行渲染）。

### 阶段 3：重页面

- `json/excel`：`Table` → TanStack Table，`Upload` → 原生；`xlsx` 解析逻辑不动
- `code/formatter`：`Form` → 受控 state
- `json/json-editor`：`Dropdown` → `dropdown-menu`

### 阶段 4：卸载

`pnpm remove antd @ant-design/cssinjs`，移除 `main.tsx` 的 `StyleProvider`、`globals.css` 的 `antd` layer，检查亮/暗色与移动端。

## 三·五、阶段 4 完成记录

- 依赖：`pnpm remove antd @ant-design/cssinjs`（`@ant-design/cssinjs` 既是直接依赖也是 antd 的传递依赖，一并移除）
- `main.tsx`：删除 `StyleProvider`，`TooltipProvider` 直接挂在 `StrictMode` 下
- `globals.css`：层声明改为 `@layer theme, base, components, utilities;`，不再有 `antd` 层
- 验收：`tsc -b`、`vite build` 通过；抽查 `/json/excel`、`/password`、`/image/qrcode`、`/tiptap`、`/totp`、`/transform`、`/json/json-editor` 七个页面无报错，亮色与 `.dark` 暗色均正常

## 四、antd 使用白名单

迁移完成一个文件就从这里删除。当前 0 个文件，antd 依赖已移除，完成。
