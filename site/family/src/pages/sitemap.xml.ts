import type { APIRoute } from 'astro';
import { allPosts, postsIn } from '~/lib/posts';
import { paginate } from '~/lib/related';
import { absoluteUrl, PAGE_SIZE } from '~/lib/site';
import { CATEGORIES } from '~/lib/taxonomy';

export const GET: APIRoute = async () => {
  const posts = await allPosts();
  const newest =
    posts
      .map((p) => p.updated)
      .sort()
      .at(-1) ?? '2026-12-11';
  const entries: { url: string; lastmod: string }[] = [{ url: absoluteUrl(), lastmod: newest }];
  for (const category of CATEGORIES) {
    const inCategory = postsIn(posts, category.slug);
    // Empty listings are noindex, so they stay out of the sitemap.
    if (inCategory.length === 0) continue;
    entries.push({ url: absoluteUrl(category.slug), lastmod: newest });
    for (const sub of category.subcategories) {
      if (postsIn(posts, category.slug, sub.slug).length > 0) {
        entries.push({ url: absoluteUrl(category.slug, sub.slug), lastmod: newest });
      }
    }
    paginate(inCategory, PAGE_SIZE)
      .slice(1)
      .forEach((_, i) => {
        entries.push({ url: absoluteUrl(category.slug, 'page', String(i + 2)), lastmod: newest });
      });
  }
  for (const post of posts) entries.push({ url: absoluteUrl(post.slug), lastmod: post.updated });
  const body = entries.map((e) => `<url><loc>${e.url}</loc><lastmod>${e.lastmod}</lastmod></url>`).join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`,
    { headers: { 'content-type': 'application/xml' } },
  );
};
