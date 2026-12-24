import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../posts';
import { SITE } from '../site';
import { absoluteUrl, siteOrigin } from '../lib/site-url';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  const site = context.site?.href || `${siteOrigin()}/`;

  return rss({
    title: SITE.name,
    description: SITE.description || SITE.intro,
    site,
    xmlns: {
      atom: 'http://www.w3.org/2005/Atom',
    },
    customData: `<language>${SITE.locale || 'zh-CN'}</language>
    <atom:link href="${absoluteUrl('/rss.xml')}" rel="self" type="application/rss+xml" />
    <copyright>© ${new Date().getFullYear()} ${SITE.author}</copyright>
    <managingEditor>${SITE.author}</managingEditor>
    <webMaster>${SITE.author}</webMaster>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.summary,
      pubDate: post.data.date,
      categories: [post.data.category, ...post.data.tags].filter(Boolean),
      link: `/posts/${post.id}/`,
    })),
  });
}
