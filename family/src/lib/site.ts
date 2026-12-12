// Site constants and URL helpers. The hub is one static Worker mounted at oriz.in/blog/family/
// (Next.js basePath and wrangler assets.base_path are both /blog/family).

export const BASE_PATH = '/blog/family';
export const ORIGIN = 'https://oriz.in';

export const HUB = {
  slug: 'family',
  name: 'Oriz Family',
  title: 'Family, relationships and pets',
  tagline:
    'Plain guides to family money, paperwork, parenting, weddings, relationships, senior care and pets in India.',
  locale: 'en_IN',
} as const;

/** Page size for category and subcategory listings. */
export const PAGE_SIZE = 10;

/** Route inside the app, for next/link (no base path). Always starts and ends with a slash. */
export function route(...segments: readonly string[]): string {
  const path = segments
    .flatMap((segment) => segment.split('/'))
    .filter((part) => part.length > 0)
    .join('/');
  return path ? `/${path}/` : '/';
}

/** Public path including the base path, for plain <a> tags, canonical URLs and JSON-LD. */
export function publicPath(...segments: readonly string[]): string {
  const inner = route(...segments);
  return inner === '/' ? `${BASE_PATH}/` : `${BASE_PATH}${inner}`;
}

/** Absolute URL on oriz.in. */
export function absoluteUrl(...segments: readonly string[]): string {
  return `${ORIGIN}${publicPath(...segments)}`;
}

export function postRoute(slug: string): string {
  return route(slug);
}

export function listingRoute(category: string, subcategory?: string, page = 1): string {
  const parts = subcategory ? [category, subcategory] : [category];
  return page > 1 ? route(...parts, 'page', String(page)) : route(...parts);
}

/** Sibling oriz.in apps used by <ToolLink>. Only documents (/pdf/) is live today; the rest are planned. */
export const TOOL_APPS: Record<string, { readonly name: string; readonly path: string }> = {
  money: { name: 'Oriz Money', path: '/money/' },
  documents: { name: 'Oriz Documents', path: '/pdf/' },
  images: { name: 'Oriz Images', path: '/images/' },
  text: { name: 'Oriz Text', path: '/text/' },
};

export function toolUrl(app: string, tool: string): string {
  const base = TOOL_APPS[app]?.path ?? '/tools/';
  const slug = tool.replace(/^\/+|\/+$/g, '');
  return `${ORIGIN}${base}${slug ? `${slug}/` : ''}`;
}

/** Pagefind indexes out/ without the base path (/x/), so put /blog/family back before navigating. */
export function withBase(url: string): string {
  if (/^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith('//')) return url;
  if (url === BASE_PATH || url.startsWith(`${BASE_PATH}/`)) return url;
  return `${BASE_PATH}${url.startsWith('/') ? url : `/${url}`}`;
}
