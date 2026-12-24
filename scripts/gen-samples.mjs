import fs from 'node:fs';
import path from 'node:path';

const dir = path.join('src', 'content', 'posts');
const cats = ['开发', '随笔', '运维', '游戏'];
const tagPool = ['随笔', 'CSharp', '缓存', '前端', 'Astro', 'Docker', 'Linux', '笔记', 'Terra', '终端'];
const titles = [
  '终端日志：今日构建记录',
  '接口限流的几种常见做法',
  '本地调试 Nginx 反向代理',
  '给博客加分页之前的准备',
  '静态站部署到对象存储',
  'Markdown 写作习惯小结',
  '侧栏名片交互小改',
  '主题切换闪烁排查',
  '内容集合 schema 笔记',
  '封面图比例与卡片高度',
  '归档页时间线样式',
  '标签云排序规则',
  '草稿与发布流程',
  '阅读进度条要不要做',
  '代码高亮主题对齐',
  '移动端抽屉导航复盘',
  'SEO 描述怎么写短',
  'favicon 与主题色',
  'RSS 要不要先上',
  '搜索可以后置',
  '示例推文批次 A',
  '示例推文批次 B',
  '示例推文批次 C',
  '缓存击穿与穿透',
  '日志级别怎么选',
  '健康检查探针',
  '容器镜像瘦身',
  'CI 失败快速定位',
  '依赖升级清单',
  '类型收窄小技巧',
  '异步取消与超时',
  '表单校验边界',
  '空状态文案规范',
  '无障碍焦点顺序',
  '减少动态效果适配',
  '分页页码折叠算法',
  '预取策略 hover',
  '客户端路由注意点',
  '提示气泡裁切问题',
  '联系方式图标行',
  '分类页路由设计',
  '标签页路由设计',
  '示例长标题：关于如何在个人终端里写清楚一篇技术备忘',
  '周末折腾记录',
  '读书摘抄短记',
  '工具链版本钉扎',
  '环境变量分层',
  '密钥不要进仓库',
  '发布检查清单',
  '下一篇留给真正的内容',
];

fs.mkdirSync(dir, { recursive: true });

// 清掉旧 sample-*.md
for (const f of fs.readdirSync(dir)) {
  if (/^sample-\d+\.md$/.test(f)) fs.unlinkSync(path.join(dir, f));
}

const start = Date.UTC(2026, 0, 1);
for (let i = 0; i < titles.length; i++) {
  const d = new Date(start + i * 86400000 * 0.7);
  const y = d.toISOString().slice(0, 10);
  const cat = cats[i % cats.length];
  const tags = [tagPool[i % tagPool.length], tagPool[(i + 3) % tagPool.length]];
  const id = `sample-${String(i + 1).padStart(2, '0')}`;
  const cover = i % 5 === 0 ? 'cover: /cover.svg\n' : '';
  const body = `---
title: ${JSON.stringify(titles[i])}
date: ${y}
category: ${cat}
${cover}summary: 用于验证分页与列表排版的示例文章（${i + 1}/${titles.length}）。
tags: [${tags.map((t) => JSON.stringify(t)).join(', ')}]
---

## 摘要

这是自动生成的示例推文，方便检查首页分页、分类与标签列表。

## 正文

- 分类：${cat}
- 标签：${tags.join('、')}

> 示例引用：终端已记录本条作战日志。
`;
  fs.writeFileSync(path.join(dir, `${id}.md`), body, 'utf8');
}

console.log(`wrote ${titles.length} sample posts`);
