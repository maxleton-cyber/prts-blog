---
title: Hello World
category: 随笔
date: 2026-03-24
summary: 第一篇文章：确认博客能正常构建、发布，并演示 PRTS 消息框写法。
tags:
  - hello
draft: false
---

欢迎来到本站。这是模板自带的示例文章，删掉或改写成你自己的内容即可。

## 写新文章

在 `src/content/posts/` 下新建 Markdown，填好 frontmatter：

- `title` / `summary` / `date` / `category` / `tags`
- 可选 `cover`：封面图路径（放在 `public/` 下）

然后重新构建并部署。

## 消息框演示

正文里用 **专有识别码** `:::ak-变体名` 才能变成 PRTS Message（单独写 `warning` 或 `:::warning` 不会生效）：

:::ak-info[提示]
这是默认信息框，适合补充说明。
:::

:::ak-success[完成]
构建与发布流程已跑通。
:::

:::ak-warning[注意]
改域名、评论、统计请编辑 `src/site.ts`，不要把个人密钥提交到公开模板分支。
:::

:::ak-danger[危险]{stripes}
删除文章或强制推送前请确认，操作可能不可撤销。
:::

:::ak-neutral{noicon}
中性说明，默认无图标。
:::

:::ak-accent{banner}
页顶风格公告示例（banner）。
:::

更多修饰与变体见仓库 README。
