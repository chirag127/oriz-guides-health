// Related posts, computed at build time (no AI): shared subcategory, category and tags.
export interface RelatedInput {
  readonly slug: string;
  readonly category: string;
  readonly subcategory: string;
  readonly tags: readonly string[];
  readonly type: 'pillar' | 'supporting';
  readonly published: string;
}

/** Tags so common in this hub that sharing them says little. */
const WEAK_TAGS = new Set(['india']);

export function relatedScore(a: RelatedInput, b: RelatedInput): number {
  let score = 0;
  if (a.category === b.category) score += 2;
  if (a.subcategory === b.subcategory) score += 3;
  const tags = new Set(a.tags.filter((tag) => !WEAK_TAGS.has(tag)));
  for (const tag of b.tags) if (tags.has(tag)) score += 2;
  // A pillar and its supporting posts link to each other.
  if (a.category === b.category && a.type !== b.type) score += 1;
  return score;
}

export function relatedPosts<T extends RelatedInput>(post: T, all: readonly T[], limit = 4): T[] {
  return all
    .filter((other) => other.slug !== post.slug)
    .map((other) => ({ other, score: relatedScore(post, other) }))
    .filter(({ score }) => score > 0)
    .sort(
      (x, y) =>
        y.score - x.score ||
        (x.other.published === y.other.published
          ? x.other.slug.localeCompare(y.other.slug)
          : x.other.published < y.other.published
            ? 1
            : -1),
    )
    .slice(0, limit)
    .map(({ other }) => other);
}
