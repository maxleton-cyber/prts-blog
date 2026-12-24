import { SITE } from '../site';

/** 站点根 URL（无尾斜杠） */
export function siteOrigin(): string {
  return String(SITE.url || '').replace(/\/+$/, '') || 'http://localhost:4321';
}

/** 把站内路径或绝对 URL 收成绝对地址 */
export function absoluteUrl(pathOrUrl = '/'): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const path = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return new URL(path, `${siteOrigin()}/`).href;
}
