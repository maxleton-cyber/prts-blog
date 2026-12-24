export type SiteLink = {
  name: string;
  url: string;
  /** github | email | rss | link（默认） */
  kind?: 'github' | 'email' | 'rss' | 'link';
};

// 个性化：改这里
export const SITE = {
  /**
   * 生产站绝对地址（无尾斜杠）。须与部署域名一致，影响 canonical / sitemap / OG / RSS。
   * 换域名时只改这一处；astro.config 会同步读取。
   */
  url: 'https://blog.maxleton.top',
  name: 'MaxLeton 的终端',
  en: 'PERSONAL ARCHIVE',
  intro: '记录开发、折腾和游戏。',
  /** 稍长的站点说明，给 SEO description 与 llms.txt 用 */
  description:
    'MaxLeton 的个人博客：开发笔记、折腾记录与游戏相关文章。基于 Astro，界面采用 PRTS Design。',
  author: 'MaxLeton',
  locale: 'zh-CN',
  /** 侧栏 / 抽屉头像；放 public/ 下 */
  avatar: '/avatar.jpg',
  /** 默认分享图（相对站点根路径）；文章有 cover 时优先生效 */
  ogImage: '/cover.svg',
  /** 明日方舟 UID；名片图标点击后展示，不跳转 */
  arknightsUid: '123456789',
  links: [
    { name: 'GitHub', url: 'https://github.com/', kind: 'github' },
    /** 改成你的邮箱地址 */
    { name: '邮箱', url: 'mailto:hello@example.com', kind: 'email' },
    { name: 'RSS', url: '/rss.xml', kind: 'rss' },
  ] satisfies SiteLink[],
  /** 页脚「探索」列；按需增删 */
  explore: [
    { name: '个人主页', url: 'https://maxleton.top' },
  ] satisfies { name: string; url: string }[],
  /**
   * 文章评论（Waline，与 maxleton-blog / Graphite 同源）
   * 关评论：enable: false
   */
  waline: {
    enable: true,
    serverURL: 'https://waline.maxleton.top',
    lang: 'zh-CN',
  },
  /**
   * 页脚访问统计（Qexo，与 maxleton-blog / Graphite 同源）
   * 关统计：enable: false；新域名需在 Qexo 后台加白名单
   */
  qexo: {
    enable: true,
    url: 'https://adminblog.maxleton.top',
  },
};
