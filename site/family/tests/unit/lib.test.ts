import { describe, expect, it } from 'vitest';
import { GLOSSARY } from '~/lib/glossary';
import { paginate, relatedPosts } from '~/lib/related';
import { splitText } from '~/lib/remark-glossary';
import { absoluteUrl, listingRoute, publicPath, route, toolUrl } from '~/lib/site';
import { CATEGORIES, findSubcategory, slugTitle } from '~/lib/taxonomy';

describe('site URLs', () => {
  it('builds routes with leading and trailing slashes', () => {
    expect(route()).toBe('/');
    expect(route('weddings')).toBe('/weddings/');
    expect(route('a/b', 'c')).toBe('/a/b/c/');
  });

  it('adds the /blog/family base path for public URLs', () => {
    expect(publicPath()).toBe('/blog/family/');
    expect(publicPath('nomination-rules-india-2026')).toBe('/blog/family/nomination-rules-india-2026/');
    expect(absoluteUrl('pets')).toBe('https://oriz.in/blog/family/pets/');
  });

  it('builds paginated listing routes', () => {
    expect(listingRoute('pets')).toBe('/pets/');
    expect(listingRoute('pets', 'dogs')).toBe('/pets/dogs/');
    expect(listingRoute('pets', 'dogs', 2)).toBe('/pets/dogs/page/2/');
    expect(listingRoute('pets', undefined, 3)).toBe('/pets/page/3/');
  });

  it('links tools to sibling apps and falls back for unknown apps', () => {
    expect(toolUrl('documents', 'merge')).toBe('https://oriz.in/pdf/merge/');
    expect(toolUrl('unknown', 'x')).toBe('https://oriz.in/tools/x/');
  });
});

describe('taxonomy', () => {
  it('has 7 categories with unique subcategory slugs', () => {
    expect(CATEGORIES).toHaveLength(7);
    for (const category of CATEGORIES) {
      const slugs = category.subcategories.map((s) => s.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
  });

  it('titles slugs and finds subcategories', () => {
    expect(slugTitle('school-fees-and-rte')).toBe('School fees and RTE');
    expect(findSubcategory('relationships-and-marriage', 'communication-and-conflict')?.title).toBe(
      'Communication and conflict',
    );
    expect(findSubcategory('pets', 'nope')).toBeUndefined();
  });
});

describe('related posts and pagination', () => {
  const base = { type: 'supporting' as const };
  const posts = [
    { ...base, slug: 'a', title: 'A', category: 'c1', subcategory: 's1', tags: ['x', 'y'] },
    { ...base, slug: 'b', title: 'B', category: 'c1', subcategory: 's1', tags: ['x'] },
    { ...base, slug: 'c', title: 'C', category: 'c2', subcategory: 's2', tags: ['y'] },
    { ...base, slug: 'd', title: 'D', category: 'c3', subcategory: 's3', tags: [] },
  ];

  it('ranks by shared tags and subcategory, excludes itself and unrelated posts', () => {
    const [first] = posts;
    if (!first) throw new Error('fixture');
    expect(relatedPosts(first, posts).map((p) => p.slug)).toEqual(['b', 'c']);
  });

  it('paginates into fixed-size pages', () => {
    expect(paginate([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    expect(paginate([], 10)).toEqual([[]]);
  });
});

describe('glossary', () => {
  it('has unique ids', () => {
    const ids = GLOSSARY.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('wraps only the first match and keeps the surrounding text', () => {
    const entry = GLOSSARY.find((g) => g.id === 'nominee');
    if (!entry) throw new Error('fixture');
    const nodes = splitText('Name a nominee and a second nominee.', { entry, pattern: /\bnominee\b/i });
    expect(nodes).toHaveLength(3);
    expect(nodes?.[0]).toEqual({ type: 'text', value: 'Name a ' });
    expect(nodes?.[2]).toEqual({ type: 'text', value: ' and a second nominee.' });
  });

  it('returns null when the term is absent', () => {
    const entry = GLOSSARY.find((g) => g.id === 'kyc');
    if (!entry) throw new Error('fixture');
    expect(splitText('No match here', { entry, pattern: /\bKYC\b/ })).toBeNull();
  });
});
