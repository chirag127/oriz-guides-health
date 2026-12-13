// Remark plugins for post links and diagrams.
//
// Posts written under the older plan link to /blog/<slug>/. This hub is one Worker mounted at
// /blog/family/, so a post lives at /blog/family/<slug>/. remarkHubLinks rewrites links to posts of
// this hub; links to other hubs (/blog/health/) stay as they are.
//
// remarkMermaid turns ```mermaid code blocks into <Mermaid chart="..." /> before Shiki sees them.
import type { Code, Link, Root } from 'mdast';
import type { MdxJsxFlowElement } from 'mdast-util-mdx-jsx';

const FLAT_POST = /^\/blog\/([a-z0-9-]+)\/?(#.*)?$/;

/** Rewrites /blog/<slug>/ to /blog/<hub>/<slug>/ when <slug> is a post in this hub. */
export function rewritePostHref(href: string, hub: string, postSlugs: ReadonlySet<string>): string {
  const match = FLAT_POST.exec(href);
  if (!match) return href;
  const slug = match[1] ?? '';
  if (!postSlugs.has(slug)) return href;
  return `/blog/${hub}/${slug}/${match[2] ?? ''}`;
}

interface AnyNode {
  type: string;
  children?: AnyNode[];
}

function eachNode(node: AnyNode, fn: (node: AnyNode, parent: AnyNode | null, index: number) => void): void {
  const visit = (current: AnyNode, parent: AnyNode | null, index: number) => {
    fn(current, parent, index);
    current.children?.forEach((child, i) => {
      visit(child, current, i);
    });
  };
  visit(node, null, 0);
}

export function remarkHubLinks(options: { readonly hub: string; readonly postSlugs: readonly string[] }) {
  const slugs = new Set(options.postSlugs);
  return (tree: Root): void => {
    eachNode(tree as unknown as AnyNode, (node) => {
      if (node.type !== 'link') return;
      const link = node as unknown as Link;
      link.url = rewritePostHref(link.url, options.hub, slugs);
    });
  };
}

export function remarkMermaid() {
  return (tree: Root): void => {
    eachNode(tree as unknown as AnyNode, (node, parent, index) => {
      if (node.type !== 'code' || !parent?.children) return;
      const code = node as unknown as Code;
      if (code.lang !== 'mermaid') return;
      const element: MdxJsxFlowElement = {
        type: 'mdxJsxFlowElement',
        name: 'Mermaid',
        attributes: [{ type: 'mdxJsxAttribute', name: 'chart', value: code.value }],
        children: [],
      };
      parent.children[index] = element as unknown as AnyNode;
    });
  };
}
