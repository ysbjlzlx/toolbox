# AGENTS.md

给 AI 编码助手的项目约定。只写「不写下来就会做错」的内容，通用最佳实践不在这里重复。

## 命令

| 目的   | 命令                                                                     |
| ------ | ------------------------------------------------------------------------ |
| 开发   | `pnpm dev`（5173，通常由用户自己常驻）                                   |
| 构建   | `pnpm build`（= `tsc -b && vite build`，类型检查走 TypeScript 7 / tsgo） |
| 检查   | `pnpm lint`（oxlint）；自动修复 `pnpm lint:fix`                          |
| 格式   | `pnpm fmt`（写入）；只校验不写 `pnpm fmt:check`                          |
| 测试   | `pnpm test`（unit 走 jsdom，browser 走 playwright）                      |
| 死代码 | `pnpm knip`                                                              |

`lefthook` 已在 `prepare` 注册：pre-commit 跑 oxlint + oxfmt，commit-msg 跑 commitlint。手写提交信息时必须是 `type: 描述` 的 conventional 格式。

## 技术栈

React 19 + Vite 8（rolldown） + Tailwind 4（`@tailwindcss/vite`） + shadcn（`base-maia` 变体，Base UI 底座，见 `components.json`） + react-router 7 + zustand + i18next + oxlint / oxfmt。pnpm workspace 含 `packages/colors`（`@repo/colors`）、`packages/random-string`（`@repo/random-string`）两个内部包。

**已全量迁移到 shadcn，不要再引入 antd。** 也不要因为"统一技术栈"去替换 Vite / Tailwind / 路由方案。

## 目录

- `src/routes.tsx`：**唯一**路由表，所有页面一律 `lazy: () => import(...)`。新增页面必须在这里登记。
- `src/pages/<领域>/<页面>/page.tsx`：单页；有配套子组件时用 `<页面>/index.tsx` + 同级组件文件。
- `src/layouts/next-layout.tsx`：侧栏 + 顶栏骨架，承担全站唯一滚动容器。
- `src/layouts/next-menu-data.tsx`：侧栏菜单数据，每项需 `name` / `tips`（hover 展示）/ `path`。
- `src/components/`：跨页公共组件；`src/components/ui/`：shadcn 生成物。
- `src/stores/`：zustand（JSON 编辑器 / Diff / Formatter / Tab 状态）。
- `src/lib`、`src/utils`、`src/hooks`：纯逻辑与工具。

页面组件统一 `export const Component: FC = () => ...`（`src/pages/page.tsx` 首页是 default 导出，属例外）。

## 硬规则

1. **`src/components/ui/**` 和 `src/components/editor/**` 不手改。** 它们是 `shadcn` / registry 生成物，同时被 oxfmt、oxlint、knip 忽略。要调外观只能改调用处 props、`src/globals.css` 的 CSS 变量，或在外面包一层组件。需要新版组件时用 `shadcn` CLI 重新拉取。
2. `ui/` 内部 `import { cn } from "cn"` 来自 npm 包 `cn`，不是 `@/lib/utils`。不要"顺手修正"这个导入。
3. **每个页面最外层必须是 `PageContainer`**（`src/components/PageContainer.tsx`），并按内容选 `size`：`narrow`（max-w-3xl，短表单）/ `default`（max-w-5xl）/ `wide`（max-w-7xl，编辑器与表格）/ `full`。默认高度随内容、短页面由 `min-h-full` 撑满可视区，超出由 layout 的滚动容器承担；**需要锁定为视口高度的页面（编辑器类）必须传 `fill`**，否则内部 `flex-1` 与 `h-full` 会塌缩。
4. 例外：`/`（首页 `src/pages/page.tsx`）和 `/playground` 不在 `NextLayout` 内，不用 `PageContainer`。不要"统一"它们。
5. 编辑器类页面统一用「`PageContainer` + `rounded-lg border` 面板」结构，不要自己加 `padding`/`height` 计算。

## 格式化与检查

工具链是 `oxlint`（诊断）+ `oxfmt`（格式化），配置在 `.oxlintrc.json` / `.oxfmtrc.json`，两者都忽略 `src/components/ui/**` 与 `src/components/editor/**`。

- `oxfmt` 语义等同 Prettier（`semi: true`、`trailingComma: "all"`、`printWidth: 120`），并开启了 `sortImports` 与 `sortTailwindcss`（`stylesheet: src/globals.css`，函数名单 `cn` / `clsx` / `cva`）。**类名顺序由 oxfmt 负责，不要手动重排，也不要新增同类排序规则。**
- `sortPackageJson` 开启，`package.json` 的键顺序由 oxfmt 维护；**不要手动调整键顺序**，改动后跑 `pnpm exec oxfmt --write package.json`。
- 需要保住手写排版的句子（例如刻意单行的字符数组），用 `// prettier-ignore` 让 oxfmt 跳过；旧的 `// biome-ignore format:` 已失效，不要再用。
- 写法上遇到的 `eslint` 规则名在 oxlint 里带插件前缀（如 `eslint/no-shadow`），但无需手写禁用——优先修代码。
- 原来 CSS 由 stylelint 校验，现已移除：`src/globals.css` 只被格式化，规则正确性靠人工把关。

## 构建与分包

`vite.config.ts` 的 `codeSplitting.groups` **只允许 `vendor`（react / react-dom / scheduler / react-router）这一组**。

不要给其它库新建命名组。曾经的 `json-editor` 组把 Vite 的 modulepreload 辅助模块和 React 一起吞进 chunk，导致入口反向静态依赖 ace 与 vanilla-jsoneditor，全站每条路由白下载约 482 KB gz。新增任何分组前先 `pnpm build`，确认 `dist/assets/index-*.js` 的静态 `from"./xxx.js"` 里没有出现编辑器大 chunk。

## 编辑器归属（并存，各有各的页面）

| 库                               | 使用页面                                                                                                        |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Monaco（`@monaco-editor/react`） | `code/formatter`、`code/conversion`、`json/excel`、`json/formatter`、`json/json-diff`，统一走 `CodeEditor` 封装 |
| `vanilla-jsoneditor`             | `json/json-editor`                                                                                              |
| Quill（`quill`）                 | `writer`                                                                                                        |
| CodeMirror                       | 仅作为 `vanilla-jsoneditor`、`@mdxeditor/editor`、`@milkdown/crepe` 的内部依赖，项目不直接引用                  |

改编辑器相关代码前先确认页面归属，不要把某一套编辑器的用法套到另一页上。

Monaco 由 `src/lib/monaco.ts` 统一注册：本地打包、worker 走 `new Worker(new URL(...), import.meta.url)`，页面只用加一行 `import "@/lib/monaco";`。代码面板统一用 `src/components/monaco-editor/CodeEditor.tsx`（深色主题、关 minimap），不要再直接 new `Editor`。monaco 0.58 的语言服务挂在顶层命名空间（`monaco.json.jsonDefaults`、`monaco.html.registerHTMLLanguageService`），`monaco.languages.json` 这类 0.55 老写法已不存在。Groovy 没有 Monaco 语法定义，`code/formatter` 里退化为纯文本高亮，格式化仍走 groovy-beautify。

## 验证与交付

- 改完必须 `pnpm build`、`pnpm lint`、`pnpm fmt:check` 干净；涉及 UI 的改动在 `pnpm preview`（或用户已开的 dev server）里真实点一遍。
- **不要重启或杀掉用户的 dev server 进程**（5173），需要验证就另起 `vite preview`。
- 提交由用户明确要求后再执行；**不要自动 `git push`**。
- AI 参与的提交在 commit message 末尾追加 trailer：`Assisted-by: Doubao <noreply@doubao.com>`。author / committer 保持仓库配置的真实作者，不要改写。
- 改动范围严格限定在用户要求的范围内，不要顺带"优化"无关文件。
