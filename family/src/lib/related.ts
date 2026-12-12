// Related posts at build time: deterministic scoring by shared tags, subcategory and category.
// No embeddings or AI calls (round 21: build-time, deterministic).

export interface RelatedInput {
  readonly slug: string;
  readonly category: string;
  readonly subcategory: string;
  readonly tags: readonly string[];
  readonly type: 'pillar' | 'supporting';
  readonly title: string;
}

export function relatedScore(a: RelatedInput, b: RelatedInput): number {
  if (a.slug === b.slug) return -1;
  const shared = b.tags.filter((tag) => a.tags.includes(tag)).length;
  let score = shared * 3;
  if (a.subcategory === b.subcategory && a.category === b.category) score += 4;
  else if (a.category === b.category) score += 2;
  if (b.type === 'pillar') score += 1;
  return score;
}

/** Top `limit` related posts, best first. Ties break by title so the output is stable. */
export function relatedPosts<T extends RelatedInput>(post: RelatedInput, all: readonly T[], limit = 4): T[] {
  return all
    .map((candidate) => ({ candidate, score: relatedScore(post, candidate) }))
    .filter((entry) => entry.score > 0)
    .sort((x, y) => y.score - x.score || x.candidate.title.localeCompare(y.candidate.title))
    .slice(0, limit)
    .map((entry) => entry.candidate);
}

/** Splits a list into pages of `size`. Always returns at least one (maybe empty) page. */
export function paginate<T>(items: readonly T[], size: number): T[][] {
  if (items.length === 0) return [[]];
  const pages: T[][] = [];
  for (let i = 0; i < items.length; i += size) pages.push(items.slice(i, i + size));
  return pages;
}
