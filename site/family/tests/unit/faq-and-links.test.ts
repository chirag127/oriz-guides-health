import { describe, expect, it } from 'vitest';
import { extractFaqsFromMdx } from '~/lib/faq';
import { rewritePostHref } from '~/lib/remark-links';
import { withBase } from '~/lib/site';

describe('extractFaqsFromMdx', () => {
  it('extracts questions and plain-text answers under Frequently asked questions', () => {
    const mdx = [
      '---',
      'title: Demo',
      '---',
      '## Intro',
      'Text.',
      '## Frequently asked questions',
      '### Is a nominee the same as an heir?',
      'No. A **nominee** gets paid and holds money for [heirs](/blog/a/).',
      '### Do I need a will?',
      'Yes, write one.',
      '## Next section',
      'Not an FAQ.',
    ].join('\n');

    expect(extractFaqsFromMdx(mdx)).toEqual([
      {
        question: 'Is a nominee the same as an heir?',
        answer: 'No. A nominee gets paid and holds money for heirs.',
      },
      {
        question: 'Do I need a will?',
        answer: 'Yes, write one.',
      },
    ]);
  });

  it('returns an empty list when no FAQ section exists', () => {
    expect(extractFaqsFromMdx('## Intro\nHello.')).toEqual([]);
  });
});

describe('rewritePostHref', () => {
  const slugs = new Set(['family-money-paperwork-india', 'nomination-rules-india-2026']);

  it('rewrites links to posts in this hub and preserves anchors', () => {
    expect(rewritePostHref('/blog/family-money-paperwork-india/', 'family', slugs)).toBe(
      '/blog/family/family-money-paperwork-india/',
    );
    expect(rewritePostHref('/blog/family-money-paperwork-india/#part-2', 'family', slugs)).toBe(
      '/blog/family/family-money-paperwork-india/#part-2',
    );
  });

  it('leaves links to other hubs and non-blog paths unchanged', () => {
    expect(rewritePostHref('/blog/health/', 'family', slugs)).toBe('/blog/health/');
    expect(rewritePostHref('/blog/family/relationships-and-marriage/', 'family', slugs)).toBe(
      '/blog/family/relationships-and-marriage/',
    );
    expect(rewritePostHref('https://oriz.in/tools/', 'family', slugs)).toBe('https://oriz.in/tools/');
  });
});

describe('withBase', () => {
  it('adds /blog/family once for relative Pagefind URLs and skips absolute URLs', () => {
    expect(withBase('/nomination-rules-india-2026/')).toBe('/blog/family/nomination-rules-india-2026/');
    expect(withBase('/blog/family/pets/')).toBe('/blog/family/pets/');
    expect(withBase('https://oriz.in/tools/')).toBe('https://oriz.in/tools/');
  });
});
