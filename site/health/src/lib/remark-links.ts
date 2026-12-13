// Posts link to each other as /blog/<slug>/ (the flat post URL written by the content stage). This hub is
// served under /blog/health, so a link to a health post becomes /blog/health/<slug>/. Links to other hubs
// (/blog/tax/..., /blog/family/...) stay as they are. Links to health slugs that do not exist yet are
// rewritten too and recorded in `missing`, so the build can report them.
import type { Link, Root } from 'mdast';
import { visit } from 'unist-util-visit';
import { BASE_PATH, HUB_SLUGS } from './site';

const BLOG_LINK = /^\/blog\/([a-z0-9]+(?:-[a-z0-9]+)*)\/?(#[^\s]*)?$/;
const HUBS = new Set(HUB_SLUGS);

export interface HubLinkOptions {
  readonly slugs: ReadonlySet<string>;
  readonly missing?: Set<string>;
}

/** Returns the rewritten URL, or null when the link is not a flat health post link. */
export function rewriteHubLink(url: string, options: HubLinkOptions): string | null {
  const match = BLOG_LINK.exec(url);
  if (!match?.[1] || HUBS.has(match[1])) return null;
  const slug = match[1];
  if (!options.slugs.has(slug)) options.missing?.add(slug);
  return `${BASE_PATH}/${slug}/${match[2] ?? ''}`;
}

export function remarkHubLinks(options: HubLinkOptions) {
  return (tree: Root): void => {
    visit(tree, 'link', (node: Link) => {
      const next = rewriteHubLink(node.url, options);
      if (next) node.url = next;
    });
  };
}
