// Serialize JSX without adding nodes or reordering scripts. The captured
// browser bundles use comment markers to hydrate the document in place.
export interface DocumentNode {
  html: string;
}

type Child = DocumentNode | string | number | boolean | null | undefined | Child[];
type Attributes = Record<string, string | number | boolean | undefined>;
type Props = Attributes & { children?: Child };

const voidElements = new Set(
  'area base br col embed hr img input link meta param source track wbr'.split(' '),
);
const rawTextElements = new Set(
  'iframe noembed noframes noscript plaintext script style xmp'.split(' '),
);

function escapeText(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function renderChild(child: Child, raw: boolean): string {
  if (Array.isArray(child)) return child.map((item) => renderChild(item, raw)).join('');
  if (child == null || typeof child === 'boolean') return '';
  if (typeof child === 'object') return child.html;
  return raw ? String(child) : escapeText(String(child));
}

export function Comment({ children }: { children: string }): DocumentNode {
  return { html: `<!--${children}-->` };
}

export function jsx(tag: string | ((props: never) => DocumentNode), props: Props): DocumentNode {
  if (typeof tag === 'function') return tag(props as never);

  const { children, ...attributes } = props;
  let html = `<${tag}`;
  for (const [prop, value] of Object.entries(attributes)) {
    if (value == null || value === false) continue;
    const name = prop === 'htmlKey' ? 'key' : prop;
    const text = value === true ? '' : String(value);
    html += ` ${name}="${text.replaceAll('&', '&amp;').replaceAll('"', '&quot;')}"`;
  }
  html += '>';
  if (voidElements.has(tag)) return { html };

  const inner = renderChild(children, rawTextElements.has(tag));
  if ((tag === 'pre' || tag === 'listing' || tag === 'textarea') && inner.startsWith('\n')) {
    html += '\n';
  }
  return { html: `${html}${inner}</${tag}>` };
}

export const jsxs = jsx;
export const jsxDEV = jsx;

export namespace JSX {
  export type Element = DocumentNode;
  export interface ElementChildrenAttribute {
    children: unknown;
  }
  export interface IntrinsicElements {
    [tag: string]: {
      children?: Child;
      [attribute: string]: Child;
    };
  }
}
