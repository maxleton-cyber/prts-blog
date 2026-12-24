# PRTS Blog

基于 [Astro](https://astro.build/) 的个人博客模板，视觉与组件体系来自 **PRTS Design**（明日方舟百科 / MooncellWiki 开源设计系统）。

- 设计系统仓库：[MooncellWiki/prts-design](https://github.com/MooncellWiki/prts-design)
- 在线文档与组件：[prts-design 文档站](https://mooncellwiki.github.io/prts-design/)
- npm 包：`@mooncellwiki/prts-design-css`

本仓库将 PRTS Design 用在博客场景（页眉页脚、名片、正文、消息框、主题切换等），并带上 SEO / RSS / `llms.txt`、可选的 Waline 评论与 Qexo 访问统计。

需要 **Node.js ≥ 22.12**。

## 快速开始

```bash
npm install
npm run dev      # 本地预览
npm run build    # 产物输出到 dist/
npm run preview  # 预览构建结果
```

## 个性化（`src/site.ts`）

站名、简介、作者、头像、链接、生产域名、`SITE.url` 都在这里改。`astro.config.mjs` 会读取 `SITE.url` 作为 `site`（影响 canonical / sitemap / OG / RSS）。

| 字段 | 说明 |
|------|------|
| `url` | 生产站绝对地址，无尾斜杠 |
| `name` / `author` / `intro` / `description` | 品牌与 SEO 文案 |
| `avatar` / `ogImage` | 头像与默认分享图（放在 `public/`） |
| `links` / `explore` | 侧栏联系方式与页脚「探索」 |
| `waline` / `qexo` | 评论与访问统计（默认模板关闭，见下） |

## 分支怎么用

| 分支 | 用途 |
|------|------|
| **`main`** | 干净模板：占位配置、无真实域名/头像、评论与统计默认关闭 |
| **`site`** | 你的生产配置（域名、头像、Waline、Qexo、`CNAME` 等） |

**GitHub Pages 只构建并部署 `site` 分支。** 日常改主题/功能：先合进 `main`，再 `merge main → site`，避免个人配置回流到模板。

1. Fork / clone 后，在 `site` 分支填好自己的 `src/site.ts` 与 `public/` 资源。
2. 仓库 Settings → Pages → Source 选 **GitHub Actions**。
3. 自定义域名时：在 `site` 分支根目录放 `CNAME`（一行域名），并在 DNS 按 GitHub Pages 要求配置。

## 写文章

把 Markdown 放进 `src/content/posts/`，frontmatter 示例：

```yaml
---
title: 标题
category: 分类
date: 2026-03-24
summary: 一句话摘要（SEO、RSS、llms 都会用到）
tags: [标签]
cover: /可选封面.jpg   # 可选
draft: false
---
```

`draft: true` 的文章不会出现在列表与构建输出中。

## 正文消息框（专有识别码）

只有带 **`ak-` 前缀** 的容器指令会变成 PRTS Message。单独写 `warning`，或写 `:::warning`（无 `ak-`）**不会**变成消息框。

### 变体

| 识别码 | 含义 |
|--------|------|
| `:::ak-info` | 默认信息（蓝） |
| `:::ak-success` | 成功（绿） |
| `:::ak-warning` | 警告 |
| `:::ak-danger` | 危险 / 错误 |
| `:::ak-neutral` | 中性灰（默认无图标） |
| `:::ak-accent` | 品牌强调色 |

### 修饰（花括号，可组合）

`banner` · `stripes` · `closable` · `noicon`

### 写法

```markdown
:::ak-info[标题]
正文，可含 **Markdown**。
:::

:::ak-danger[危险区域]{stripes}
删除不可撤销。
:::

:::ak-accent{banner}
页顶公告。
:::
```

标题写在 `[…]` 里，修饰写在 `{…}` 里；顺序为「标题在前、修饰在后」。

## 评论与访问统计（自备服务）

模板**不绑定**任何第三方账号。若要启用：

- **评论**：自建 [Waline](https://waline.js.org/)（或兼容服务），在 `SITE.waline` 填 `serverURL`，并设 `enable: true`。
- **页脚统计**：自建 [Qexo](https://github.com/Qexo/Qexo)（或兼容 `/pub/statistic/` 接口），在 `SITE.qexo` 填后台 `url`，并设 `enable: true`；在后台把博客域名加入白名单。

`main` 模板默认 `enable: false`。生产请在 **`site` 分支**写入你自己的域名与服务地址，不要把密钥或仅自己使用的后端地址推进公开模板说明之外的敏感位置。

## SEO / GEO

构建后会生成：

- `/sitemap-index.xml`、`/robots.txt`
- `/rss.xml`
- `/llms.txt`、`/llms-full.txt`（便于 AI / 工具发现站点结构）

文章页带 canonical、Open Graph、JSON-LD（`BlogPosting` 等）。换域名后重新 `build` 再部署。

## 配合 AI 使用 PRTS Design

仓库提供 Cursor / Agent 可用的 skill：

**[`Docs/PRTS_Design-SKILL.md`](Docs/PRTS_Design-SKILL.md)**

用途：让 AI **按 PRTS Design 完整视觉语法**做前端（令牌、组件、版式、反模式），而不是只仿深蓝配色。

建议用法：

1. 在 Cursor 中把该文件挂为 skill，或对话里 `@Docs/PRTS_Design-SKILL.md`。
2. 改版、新页面、审查样式时明确要求遵循该 skill，并对照 [官方文档](https://mooncellwiki.github.io/prts-design/) 核对 `--ak-*` 与组件类名。
3. 本站已依赖 `@mooncellwiki/prts-design-css`；扩展 UI 时优先复用系统组件，避免另写一套皮肤。

## 设计系统在本仓库中的位置

- 组件样式：`@mooncellwiki/prts-design-css`（standalone）
- 正文排版 / 表格：`src/vendor/prts/base/`
- 页眉页脚 / 主题切换 / 目录：`src/vendor/prts/chrome/`
- 产品壳布局：`src/global.css`（布局为主，颜色与间距用 `--ak-*`）

主题键：`localStorage.ak-theme` = `light` | `dark`；未设置则跟随系统。

## 许可与致谢

- 本博客模板代码按仓库自身许可使用（若未另附 LICENSE，以 GitHub 仓库说明为准）。
- **PRTS Design** 版权与许可归 [MooncellWiki/prts-design](https://github.com/MooncellWiki/prts-design) 及其贡献者；使用其样式与文档时请遵守上游项目许可，并保留署名。
