export type SiteLink = {
  name: string;
  url: string;
  /** github | email | rss | link（默认） */
  kind?: 'github' | 'email' | 'rss' | 'link';
};

/**
 * 模板占位配置（main 分支）。
 * 部署前请在 site 分支改成你自己的域名、文案与第三方服务地址。
 */
export const SITE = {
  /**
   * 生产站绝对地址（无尾斜杠）。须与部署域名一致，影响 canonical / sitemap / OG / RSS。
   * 换域名时只改这一处；astro.config 会同步读取。
   */
  url: 'https://example.com',
  name: 'PRTS Blog',
  en: 'PERSONAL ARCHIVE',
  intro: '基于 Astro 与 PRTS Design 的个人博客模板。',
  /** 稍长的站点说明，给 SEO description 与 llms.txt 用 */
  description:
    '基于 Astro 的个人博客模板，界面采用 PRTS Design。请修改 src/site.ts 完成个性化。',
  author: 'Your Name',
  locale: 'zh-CN',
  /** 侧栏 / 抽屉头像；放 public/ 下 */
  avatar: '/avatar.svg',
  /** 默认分享图（相对站点根路径）；文章有 cover 时优先生效 */
  ogImage: '/cover.svg',
  /** 明日方舟 UID；留空则不显示名片按钮 */
  arknightsUid: '',
  links: [
    { name: 'GitHub', url: 'https://github.com/', kind: 'github' },
    { name: '邮箱', url: 'mailto:hello@example.com', kind: 'email' },
    { name: 'RSS', url: '/rss.xml', kind: 'rss' },
  ] satisfies SiteLink[],
  /** 页脚「探索」列；按需增删 */
  explore: [] satisfies { name: string; url: string }[],
  /**
   * 文章评论（Waline）——需自备服务与域名
   * 启用：填 serverURL 并设 enable: true
   */
  waline: {
    enable: false,
    serverURL: '',
    lang: 'zh-CN',
  },
  /**
   * 页脚访问统计（Qexo）——需自备后台与域名白名单
   * 启用：填 url 并设 enable: true
   */
  qexo: {
    enable: false,
    url: '',
  },
};
