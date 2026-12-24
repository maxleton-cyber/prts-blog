export const PAGE_SIZE = 10;

export type PageToken = number | 'ellipsis';

export function pageCount(total: number, size = PAGE_SIZE) {
  return Math.max(1, Math.ceil(Math.max(0, total) / size));
}

export function slicePage<T>(items: T[], page: number, size = PAGE_SIZE) {
  const safe = Math.min(Math.max(1, page), pageCount(items.length, size));
  const start = (safe - 1) * size;
  return items.slice(start, start + size);
}

/**
 * 页码序列：首页/尾页常驻，当前页附近展开，其余折叠为省略号。
 * slot ≈ PRTS page-slot（含首尾与省略，默认 7）。
 */
export function pageTokens(current: number, total: number, slot = 7): PageToken[] {
  const cur = Math.min(Math.max(1, current), Math.max(1, total));
  if (total <= 1) return [1];
  if (total <= slot) return Array.from({ length: total }, (_, i) => i + 1);

  const show = new Set<number>([1, total, cur]);
  // 当前页左右各补一页
  show.add(cur - 1);
  show.add(cur + 1);
  // 靠近端点时多展开几页，避免 1 … 2 3 这种难看结构
  if (cur <= 3) {
    show.add(2);
    show.add(3);
    show.add(4);
  }
  if (cur >= total - 2) {
    show.add(total - 1);
    show.add(total - 2);
    show.add(total - 3);
  }

  const nums = [...show].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const tokens: PageToken[] = [];
  for (let i = 0; i < nums.length; i++) {
    if (i > 0 && nums[i]! - nums[i - 1]! > 1) tokens.push('ellipsis');
    tokens.push(nums[i]!);
  }
  return tokens;
}
