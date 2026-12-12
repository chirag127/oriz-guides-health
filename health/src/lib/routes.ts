// Route parsing and static param generation for app/[...slug]/page.tsx.
// One catch-all route serves flat posts (/<slug>/), categories (/<cat>/), subcategories (/<cat>/<sub/>),
// and paginated listings (/page/<n>/, /<cat>/page/<n>/, /<cat>/<sub/>/page/<n>/).
import { PAGE_SIZE, pageCount } from './pagination';
import { getAllPosts, getPost, type Post } from './posts';
import { CATEGORIES, type Category, findCategory, findSubcategory, type Subcategory } from './taxonomy';

export type HubRoute =
  | { readonly kind: 'home-page'; readonly page: number }
  | { readonly kind: 'category'; readonly category: Category; readonly page: number }
  | {
      readonly kind: 'subcategory';
      readonly category: Category;
      readonly subcategory: Subcategory;
      readonly page: number;
    }
  | { readonly kind: 'post'; readonly post: Post };

function parsePageNumber(raw: string): number | null {
  if (!/^[1-9]\d*$/.test(raw)) return null;
  const num = Number(raw);
  return Number.isSafeInteger(num) && num >= 2 ? num : null;
}

export function resolveHubRoute(
  segments: readonly string[],
  posts: readonly Post[] = getAllPosts(),
): HubRoute | null {
  if (segments.length === 1) {
    const first = segments[0];
    if (!first) return null;
    const category = findCategory(first);
    if (category) return { kind: 'category', category, page: 1 };
    const post = posts.find((item) => item.slug === first) ?? getPost(first);
    if (post) return { kind: 'post', post };
    return null;
  }

  if (segments.length === 2) {
    const [first, second] = segments;
    if (!first || !second) return null;
    if (first === 'page') {
      const page = parsePageNumber(second);
      if (!page || page > pageCount(posts.length, PAGE_SIZE)) return null;
      return { kind: 'home-page', page };
    }
    const category = findCategory(first);
    const subcategory = category ? findSubcategory(first, second) : undefined;
    if (category && subcategory) {
      return { kind: 'subcategory', category, subcategory, page: 1 };
    }
    return null;
  }

  if (segments.length === 3) {
    const [first, second, third] = segments;
    if (!first || second !== 'page' || !third) return null;
    const category = findCategory(first);
    if (!category) return null;
    const page = parsePageNumber(third);
    const total = posts.filter((post) => post.category === category.slug).length;
    if (!page || page > pageCount(total, PAGE_SIZE)) return null;
    return { kind: 'category', category, page };
  }

  if (segments.length === 4) {
    const [first, second, third, fourth] = segments;
    if (!first || !second || third !== 'page' || !fourth) return null;
    const category = findCategory(first);
    const subcategory = category ? findSubcategory(first, second) : undefined;
    if (!category || !subcategory) return null;
    const page = parsePageNumber(fourth);
    const total = posts.filter(
      (post) => post.category === category.slug && post.subcategory === subcategory.slug,
    ).length;
    if (!page || page > pageCount(total, PAGE_SIZE)) return null;
    return { kind: 'subcategory', category, subcategory, page };
  }

  return null;
}

export function allHubStaticParams(posts: readonly Post[] = getAllPosts()): { slug: string[] }[] {
  const params: { slug: string[] }[] = [];

  const homePages = pageCount(posts.length, PAGE_SIZE);
  for (let page = 2; page <= homePages; page += 1) {
    params.push({ slug: ['page', String(page)] });
  }

  for (const category of CATEGORIES) {
    params.push({ slug: [category.slug] });
    const catPosts = posts.filter((post) => post.category === category.slug);
    const catPages = pageCount(catPosts.length, PAGE_SIZE);
    for (let page = 2; page <= catPages; page += 1) {
      params.push({ slug: [category.slug, 'page', String(page)] });
    }

    for (const sub of category.subcategories) {
      params.push({ slug: [category.slug, sub.slug] });
      const subPosts = catPosts.filter((post) => post.subcategory === sub.slug);
      const subPages = pageCount(subPosts.length, PAGE_SIZE);
      for (let page = 2; page <= subPages; page += 1) {
        params.push({ slug: [category.slug, sub.slug, 'page', String(page)] });
      }
    }
  }

  for (const post of posts) {
    if (post.slug === 'page' || findCategory(post.slug)) {
      throw new Error(`Post slug "${post.slug}" collides with a reserved route or category.`);
    }
    params.push({ slug: [post.slug] });
  }

  return params;
}
