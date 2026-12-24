/**
 * Markdown → PRTS Message
 *
 * 专有识别码：:::ak-变体名 （三冒号 + ak- 前缀 + 变体）。
 * 正文里单独写 warning / success，或写 :::warning（无 ak-）都不会变成消息框。
 *
 * 写法（标题在前、修饰在后；顺序固定）：
 *   :::ak-info[标题]
 *   正文，可含 **Markdown**
 *   :::
 *
 *   :::ak-danger[危险区域]{stripes}
 *   删除不可撤销。
 *   :::
 *
 *   :::ak-accent{banner}
 *   页顶公告
 *   :::
 *
 * 修饰（花括号，可组合）：banner | stripes | closable | noicon
 */
import { visit } from 'unist-util-visit';
import { h } from 'hastscript';

const VARIANTS = new Set(['info', 'success', 'warning', 'danger', 'neutral', 'accent']);

const ICON_PATH = {
  info: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM10.75 11h2.5v7h-2.5v-7z',
  success: 'M9.5 16.2 5.3 12l1.4-1.4 2.8 2.8 7-7L17.9 8l-8.4 8.2z',
  warning: 'M12 3 1.5 21h21L12 3zm0 6.2 6.1 10.3H5.9L12 9.2zM11 13h2v4h-2zm0 5h2v2h-2z',
};

function flag(attrs, key) {
  return attrs != null && Object.prototype.hasOwnProperty.call(attrs, key);
}

function labelText(node) {
  const parts = [];
  const walk = (n) => {
    if (!n) return;
    if (n.type === 'text') parts.push(n.value);
    if (n.children) n.children.forEach(walk);
  };
  walk(node);
  return parts.join('').trim();
}

function iconNode(kind) {
  return {
    type: 'akMessageIcon',
    data: {
      hName: 'svg',
      hProperties: {
        className: ['ak-message__icon'],
        viewBox: '0 0 24 24',
        width: '20',
        height: '20',
        'aria-hidden': 'true',
        fill: 'currentColor',
      },
      hChildren: [h('path', { d: ICON_PATH[kind] })],
    },
    children: [],
  };
}

function closeNode() {
  return {
    type: 'akMessageClose',
    data: {
      hName: 'button',
      hProperties: {
        type: 'button',
        className: ['ak-message__close'],
        'aria-label': '关闭',
        'data-ak-message-close': '',
      },
    },
    children: [{ type: 'text', value: '✕' }],
  };
}

/** 把未识别的 :name / ::name 还原成普通文本，避免 `10:00` 一类时间被拆碎 */
function restorePlainDirective(node) {
  const name = node.name || '';
  let s = node.type === 'leafDirective' ? `::${name}` : `:${name}`;
  const label = labelText(node);
  if (label) s += `[${label}]`;
  const attrs = node.attributes || {};
  const keys = Object.keys(attrs);
  if (keys.length) {
    const body = keys.map((k) => (attrs[k] === '' || attrs[k] == null ? k : `${k}=${attrs[k]}`)).join(' ');
    s += `{${body}}`;
  }
  return s;
}

function neutralizeForeignDirectives(tree) {
  visit(tree, (node, index, parent) => {
    if (!parent || typeof index !== 'number') return;
    if (node.type !== 'textDirective' && node.type !== 'leafDirective') return;
    // 仅放行将来可能的 ak- 行内指令；消息块只用 containerDirective
    if (/^ak-/.test(node.name || '')) return;
    parent.children[index] = { type: 'text', value: restorePlainDirective(node) };
    return index; // 从替换后的节点继续，避免跳过相邻节点
  });
}

export default function remarkAkMessage() {
  return (tree) => {
    neutralizeForeignDirectives(tree);

    visit(tree, (node) => {
      if (node.type !== 'containerDirective') return;

      // 专有前缀 ak-，避免与通用 :::warning 等冲突
      const m = /^ak-(.+)$/.exec(node.name || '');
      if (!m || !VARIANTS.has(m[1])) return;
      const variant = m[1];

      const attrs = node.attributes || {};
      const banner = flag(attrs, 'banner');
      const stripes = flag(attrs, 'stripes');
      const closable = flag(attrs, 'closable');
      const noicon = flag(attrs, 'noicon') || variant === 'neutral' || banner;

      let title = '';
      if (node.children[0]?.data?.directiveLabel) {
        title = labelText(node.children.shift());
      }

      const className = ['ak-message', 'ak-not-prose'];
      if (variant !== 'info') className.push(`ak-message--${variant}`);
      if (banner) className.push('ak-message--banner');
      if (stripes) className.push('ak-message--stripes');

      const iconKind =
        variant === 'success' ? 'success' : variant === 'warning' || variant === 'danger' ? 'warning' : 'info';

      const bodyChildren = [];
      if (title) {
        bodyChildren.push({
          type: 'akMessageTitle',
          data: {
            hName: 'div',
            hProperties: { className: ['ak-message__title'] },
          },
          children: [{ type: 'text', value: title }],
        });
      }
      bodyChildren.push(...node.children);

      const next = [];
      if (!noicon) next.push(iconNode(iconKind));
      next.push({
        type: 'akMessageBody',
        data: {
          hName: 'div',
          hProperties: { className: ['ak-message__body'] },
        },
        children: bodyChildren,
      });
      if (closable) next.push(closeNode());

      const hast = h('div', {
        className,
        role: variant === 'warning' || variant === 'danger' ? 'alert' : 'status',
      });
      const data = node.data || (node.data = {});
      data.hName = hast.tagName;
      data.hProperties = hast.properties;
      node.children = next;
    });
  };
}
