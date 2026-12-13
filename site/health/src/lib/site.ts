// Site constants for the health hub. The Worker serves this build under /blog/health
// (wrangler.jsonc assets.base_path), and next.config.ts sets the same basePath.
export const BASE_PATH = '/blog/health';
export const SITE_ORIGIN = 'https://oriz.in';
export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}/`;
export const SITE_NAME = 'Oriz Health';
export const SITE_TAGLINE =
  'Sourced, plain-language guides to health, fitness, mental health and healthcare access in India.';
export const PUBLISHER = 'Oriz';
export const AUTHOR_URL = 'https://oriz.in/about/';
export const PRIVACY_URL = 'https://oriz.in/legal/privacy/';

/** Hub slugs on oriz.in/blog/. Links to these stay as they are; they are separate Workers. */
export const HUB_SLUGS: readonly string[] = [
  'invest',
  'tax',
  'banking',
  'careers',
  'business',
  'tech',
  'ai',
  'gov',
  'learn',
  'health',
  'family',
  'home',
  'food',
  'travel',
  'style',
  'leisure',
];

/**
 * Path inside this hub, with the base path added. Internal links are plain <a> tags (full page loads), so
 * every page starts with a fresh ads state: a sensitive page never inherits an ad script from the page before.
 */
export function hubHref(path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}

/** Absolute canonical URL for a path inside this hub. */
export function absoluteUrl(path = '/'): string {
  return `${SITE_ORIGIN}${hubHref(path)}`;
}
