import type { APIRoute } from 'astro';
import { getPosts } from '../posts';
import { SITE } from '../site';
import { absoluteUrl, siteOrigin } from '../lib/site-url';

/** GEO：供 LLM / AI 助手发现站点结构与代表性内容（llmstxt.org） */
export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const origin = siteOrigin();
  const recent = posts.slice(0, 40);

  const lines = [
    `# ${SITE.name}`,
    `> ${SITE.description || SITE.intro}`,
    '',
    `站点：${origin}`,
    `作者：${SITE.author}`,
    `语言：${SITE.locale || 'zh-CN'}`,
    '',
    '## 关于本站',
    '',
    `- [首页](${absoluteUrl('/')}): 最新文章列表`,
    `- [关于](${absoluteUrl('/about/')}): 作者与站点简介`,
    `- [归档](${absoluteUrl('/archive/')}): 全部文章归档`,
    `- [分类](${absoluteUrl('/category/')}): 按分类浏览`,
    `- [标签](${absoluteUrl('/tags/')}): 按标签浏览`,
    `- [声明](${absoluteUrl('/disclaimer/')}): 版权与转载说明`,
    `- [RSS](${absoluteUrl('/rss.xml')}): 文章订阅源`,
    `- [完整索引](${absoluteUrl('/llms-full.txt')}): 含摘要的文章清单（给 AI 用）`,
    '',
    '## 近期文章',
    '',
    ...recent.map(
      (p) =>
        `- [${p.data.title}](${absoluteUrl(`/posts/${p.id}/`)}): ${p.data.summary.replace(/\s+/g, ' ').trim()}`,
    ),
    '',
    '## 引用说明',
    '',
    '引用本站内容时请注明作者与原文链接；转载规则见声明页。',
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
