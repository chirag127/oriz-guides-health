import { getAllPosts } from '@/lib/posts';
import { absoluteUrl } from '@/lib/site';
import { CATEGORIES, categoryPath, subcategoryPath } from '@/lib/taxonomy';

// Served at oriz.in/blog/health/sitemap.xml. robots.txt lives at the oriz.in root (not this Worker).
export function GET(): Response {
  const urls: { path: string; lastmod?: string }[] = [
    { path: '/' },
    ...CATEGORIES.flatMap((c) => [
      { path: categoryPath(c.slug) },
      ...c.subcategories.map((s) => ({ path: subcategoryPath(c.slug, s.slug) })),
    ]),
    ...getAllPosts().map((p) => ({ path: `/${p.slug}/`, lastmod: p.updated })),
  ];
  const body = urls
    .map(
      (u) =>
        `<url><loc>${absoluteUrl(u.path)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`,
    )
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`,
    { headers: { 'content-type': 'application/xml; charset=utf-8' } },
  );
}
