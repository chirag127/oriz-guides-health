// Post index built from the Astro content collection at build time. Nothing here ships to the browser.
import { type CollectionEntry, getCollection } from 'astro:content';
import { relatedPosts } from './related';
import { CATEGORIES, findCategory, findSubcategory } from './taxonomy';

export type BlogEntry = CollectionEntry<'blog'>;

export interface Post {
  readonly entry: BlogEntry;
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly category: string;
  readonly subcategory: string;
  readonly tags: readonly string[];
  readonly type: 'pillar' | 'supporting';
  readonly tldr: string;
  readonly author: string;
  readonly published: string;
  readonly updated: string;
  readonly lastChecked: string;
  readonly sources: readonly string[];
  readonly ymyl: boolean;
  readonly sensitive: boolean;
}

function toPost(entry: BlogEntry): Post {
  const d = entry.data;
  return {
    entry,
    slug: d.slug,
    title: d.title,
    description: d.description,
    category: d.category,
    subcategory: d.subcategory,
    tags: d.tags,
    type: d.type,
    tldr: d.tldr,
    author: d.author,
    published: d.published,
    updated: d.updated,
    lastChecked: d.lastChecked,
    sources: d.sources,
    ymyl: d.ymyl,
    sensitive: d.sensitive,
  };
}

/** Pillars first, then newest update, then title. */
function byListingOrder(a: Post, b: Post): number {
  if (a.type !== b.type) return a.type === 'pillar' ? -1 : 1;
  return b.updated.localeCompare(a.updated) || a.title.localeCompare(b.title);
}

let cache: Promise<Post[]> | null = null;

async function load(): Promise<Post[]> {
  const posts = (await getCollection('blog')).map(toPost);
  const seen = new Set<string>();
  for (const post of posts) {
    if (seen.has(post.slug)) throw new Error(`Duplicate post slug: ${post.slug}`);
    seen.add(post.slug);
    if (findCategory(post.slug)) throw new Error(`Post slug ${post.slug} collides with a category slug`);
    if (!findSubcategory(post.category, post.subcategory)) {
      throw new Error(
        `Post ${post.slug} has unknown category/subcategory ${post.category}/${post.subcategory}`,
      );
    }
  }
  return posts.sort(byListingOrder);
}

export function allPosts(): Promise<Post[]> {
  cache ??= load();
  return cache;
}

export function postsIn(posts: readonly Post[], category: string, subcategory?: string): Post[] {
  return posts.filter(
    (post) => post.category === category && (subcategory === undefined || post.subcategory === subcategory),
  );
}

export function newestPosts(posts: readonly Post[], limit: number): Post[] {
  return [...posts]
    .sort((a, b) => b.published.localeCompare(a.published) || a.title.localeCompare(b.title))
    .slice(0, limit);
}

export function relatedFor(posts: readonly Post[], post: Post, limit = 4): Post[] {
  return relatedPosts(post, posts, limit);
}

export function categoryCounts(posts: readonly Post[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const post of posts) {
    counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
    const key = `${post.category}/${post.subcategory}`;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}

export { CATEGORIES };
