import type { APIRoute } from 'astro';
import { getPosts } from '../posts';
import { SITE } from '../site';
import { absoluteUrl, siteOrigin } from '../lib/site-url';

/** 给 AI 的完整文章目录（标题 / 日期 / 分类 / 标签 / 摘要 / URL） */
export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const origin = siteOrigin();

  const blocks = [
    `# ${SITE.name} — 完整文章索引`,
    `> ${SITE.description || SITE.intro}`,
    '',
    `Generated for AI agents. Site: ${origin}`,
    `Author: ${SITE.author}`,
    `Total posts: ${posts.length}`,
    '',
    '---',
    '',
  ];

  for (const post of posts) {
    const date = post.data.date.toISOString().slice(0, 10);
    const tags = post.data.tags.length ? post.data.tags.join(', ') : '—';
    blocks.push(
      `## ${post.data.title}`,
      '',
      `- URL: ${absoluteUrl(`/posts/${post.id}/`)}`,
      `- Date: ${date}`,
      `- Category: ${post.data.category}`,
      `- Tags: ${tags}`,
      `- Summary: ${post.data.summary.replace(/\s+/g, ' ').trim()}`,
      '',
    );
  }

  return new Response(blocks.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
