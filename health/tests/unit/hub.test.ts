import { describe, expect, it } from 'vitest';
import { extractFaq, toPlainText } from '@/lib/faq';
import { pageCount, pageItems, pagePath } from '@/lib/pagination';
import { countWords, getAllPosts, parsePost } from '@/lib/posts';
import { relatedPosts } from '@/lib/related';
import { rewriteHubLink } from '@/lib/remark-links';
import { allHubStaticParams, resolveHubRoute } from '@/lib/routes';
import { toolTarget } from '@/lib/tools';

const FRONT = `---
title: "A test post about sleep"
description: "A description that is long enough for the schema."
slug: test-sleep
hub: health
category: mental-health
subcategory: sleep
tags: [sleep, india]
type: supporting
tldr: "Sleep matters and this summary is long enough."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: true
sensitive: true
sources:
  - https://www.who.int/
---
`;

describe('posts', () => {
  it('parses valid frontmatter and counts prose words', () => {
    const post = parsePost(`${FRONT}\n## Heading\n\nOne two three.\n`, 'mental-health/sleep/test-sleep.mdx');
    expect(post.slug).toBe('test-sleep');
    expect(post.sensitive).toBe(true);
    expect(post.words).toBe(4);
  });

  it('rejects a folder that does not match the category', () => {
    expect(() => parsePost(FRONT, 'nutrition-and-weight/sleep/x.mdx')).toThrow(/folder does not match/);
  });

  it('rejects bad frontmatter', () => {
    expect(() => parsePost(FRONT.replace('hub: health', 'hub: tax'), 'mental-health/sleep/x.mdx')).toThrow(
      /invalid frontmatter/,
    );
  });

  it('loads every real post with unique slugs', () => {
    const posts = getAllPosts();
    expect(posts.length).toBeGreaterThan(5);
    expect(new Set(posts.map((p) => p.slug)).size).toBe(posts.length);
  });

  it('ignores code fences and JSX in word counts', () => {
    expect(countWords('```mermaid\na --> b\n```\n<Chart title="x" />\nHello world')).toBe(2);
  });
});

describe('routes', () => {
  it('resolves categories, subcategories, posts and rejects unknown paths', () => {
    expect(resolveHubRoute(['mental-health'])?.kind).toBe('category');
    expect(resolveHubRoute(['mental-health', 'sleep'])?.kind).toBe('subcategory');
    const first = getAllPosts()[0];
    expect(first && resolveHubRoute([first.slug])?.kind).toBe('post');
    expect(resolveHubRoute(['no-such-page'])).toBeNull();
    expect(resolveHubRoute(['mental-health', 'page', '1'])).toBeNull();
  });

  it('generates a static param for every post and listing', () => {
    const params = allHubStaticParams().map((p) => p.slug.join('/'));
    for (const post of getAllPosts()) expect(params).toContain(post.slug);
    expect(params).toContain('healthcare-access-and-costs/government-health-schemes');
  });
});

describe('pagination', () => {
  it('splits pages and builds paths', () => {
    expect(pageCount(0)).toBe(1);
    expect(pageCount(25, 12)).toBe(3);
    expect(pageItems([1, 2, 3, 4, 5], 2, 2)).toEqual([3, 4]);
    expect(pagePath('/x/', 1)).toBe('/x/');
    expect(pagePath('/x/', 3)).toBe('/x/page/3/');
  });
});

describe('related posts', () => {
  it('ranks same subcategory first and never returns the post itself', () => {
    const base = { type: 'supporting' as const, published: '2026-12-11' };
    const a = { ...base, slug: 'a', category: 'c1', subcategory: 's1', tags: ['x'] };
    const b = { ...base, slug: 'b', category: 'c1', subcategory: 's1', tags: [] };
    const c = { ...base, slug: 'c', category: 'c2', subcategory: 's2', tags: ['x'] };
    const d = { ...base, slug: 'd', category: 'c3', subcategory: 's3', tags: ['india'] };
    const result = relatedPosts(a, [a, b, c, d]);
    expect(result.map((p) => p.slug)).toEqual(['b', 'c']);
  });
});

describe('faq', () => {
  it('extracts visible questions under the FAQ heading only', () => {
    const body =
      '## Intro\n\ntext\n\n## Frequently asked questions\n\n### Is it free?\n\nYes, **mostly** [see](/x).\n\n### Who pays?\n\nThe state.\n\n## Sources\n\n### Not a question\n\nno';
    expect(extractFaq(body)).toEqual([
      { question: 'Is it free?', answer: 'Yes, mostly see.' },
      { question: 'Who pays?', answer: 'The state.' },
    ]);
    expect(toPlainText('- a\n- b')).toBe('a b');
  });
});

describe('links and tools', () => {
  it('rewrites flat post links into the hub and leaves other hubs alone', () => {
    const missing = new Set<string>();
    const slugs = new Set(['known']);
    expect(rewriteHubLink('/blog/known/', { slugs, missing })).toBe('/blog/health/known/');
    expect(rewriteHubLink('/blog/known/#faq', { slugs, missing })).toBe('/blog/health/known/#faq');
    expect(rewriteHubLink('/blog/tax/', { slugs, missing })).toBeNull();
    expect(rewriteHubLink('https://example.com/blog/x/', { slugs, missing })).toBeNull();
    rewriteHubLink('/blog/later/', { slugs, missing });
    expect([...missing]).toEqual(['later']);
  });

  it('builds tool links and fails on an unknown app', () => {
    expect(toolTarget('documents', 'merge').href).toBe('https://oriz.in/pdf/merge/');
    expect(() => toolTarget('nope', 'x')).toThrow(/unknown app/);
  });
});
