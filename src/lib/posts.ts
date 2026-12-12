// Build-time post index: reads content/<category>/<subcategory>/<slug>.mdx, parses and validates the
// frontmatter. Listing pages, related posts, FAQ JSON-LD, the sitemap and tests use this. Fumadocs renders
// the MDX body (see lib/source.ts).
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import * as v from 'valibot';
import { parse as parseYaml } from 'yaml';
import { findSubcategory } from './taxonomy';

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const FrontmatterSchema = v.object({
  title: v.pipe(v.string(), v.minLength(10)),
  description: v.pipe(v.string(), v.minLength(20)),
  slug: v.pipe(v.string(), v.regex(SLUG)),
  hub: v.literal('health'),
  category: v.string(),
  subcategory: v.string(),
  tags: v.array(v.pipe(v.string(), v.minLength(1))),
  type: v.picklist(['pillar', 'supporting']),
  tldr: v.pipe(v.string(), v.minLength(20)),
  author: v.pipe(v.string(), v.minLength(2)),
  published: v.pipe(v.string(), v.regex(DATE)),
  updated: v.pipe(v.string(), v.regex(DATE)),
  lastChecked: v.pipe(v.string(), v.regex(DATE)),
  ymyl: v.boolean(),
  sensitive: v.boolean(),
  sources: v.array(v.pipe(v.string(), v.url())),
});

export type Frontmatter = v.InferOutput<typeof FrontmatterSchema>;

export interface Post extends Frontmatter {
  /** Path relative to content/, with forward slashes, for example `mental-health/sleep/x.mdx`. */
  readonly file: string;
  /** MDX body without the frontmatter. */
  readonly body: string;
  readonly words: number;
  readonly readingMinutes: number;
}

export const CONTENT_DIR = resolve(process.cwd(), 'content');
const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;

function mdxFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return mdxFiles(full);
    return entry.name.endsWith('.mdx') ? [full] : [];
  });
}

/** Counts prose words: code fences, JSX tags and Markdown syntax are left out. */
export function countWords(body: string): number {
  const prose = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#*_`|>-]/g, ' ');
  return prose.split(/\s+/).filter((word) => /[A-Za-z0-9]/.test(word)).length;
}

export function parsePost(source: string, file: string): Post {
  const match = FRONTMATTER.exec(source);
  if (!match?.[1]) throw new Error(`${file}: missing frontmatter`);
  const raw: unknown = parseYaml(match[1]);
  const result = v.safeParse(FrontmatterSchema, raw);
  if (!result.success) {
    const issues = result.issues.map((issue) => `${v.getDotPath(issue) ?? '(root)'}: ${issue.message}`);
    throw new Error(`${file}: invalid frontmatter\n  ${issues.join('\n  ')}`);
  }
  const data = result.output;
  const [category, subcategory] = file.split('/');
  if (data.category !== category || data.subcategory !== subcategory) {
    throw new Error(
      `${file}: folder does not match category/subcategory (${data.category}/${data.subcategory})`,
    );
  }
  if (!findSubcategory(data.category, data.subcategory)) {
    throw new Error(`${file}: unknown category/subcategory ${data.category}/${data.subcategory}`);
  }
  const body = source.slice(match[0].length);
  const words = countWords(body);
  return { ...data, file, body, words, readingMinutes: Math.max(1, Math.round(words / 220)) };
}

/** Newest first, then by title. */
export function sortPosts(posts: readonly Post[]): Post[] {
  return [...posts].sort((a, b) =>
    a.published === b.published ? a.title.localeCompare(b.title) : a.published < b.published ? 1 : -1,
  );
}

let cache: Post[] | undefined;

export function getAllPosts(dir: string = CONTENT_DIR): Post[] {
  if (dir === CONTENT_DIR && cache) return cache;
  const posts = mdxFiles(dir).map((full) =>
    parsePost(readFileSync(full, 'utf8'), relative(dir, full).split(sep).join('/')),
  );
  const seen = new Map<string, string>();
  for (const post of posts) {
    const other = seen.get(post.slug);
    if (other) throw new Error(`Duplicate slug ${post.slug} in ${other} and ${post.file}`);
    seen.set(post.slug, post.file);
  }
  const sorted = sortPosts(posts);
  if (dir === CONTENT_DIR) cache = sorted;
  return sorted;
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

export function postPath(slug: string): string {
  return `/${slug}/`;
}
