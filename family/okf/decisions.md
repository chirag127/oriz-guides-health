---
type: Reference
description: Decisions behind the family hub content (taxonomy, layout, frontmatter, YMYL, sensitive pages, migration).
tags: [decisions, blog, family, content, migration]
generated:
  by: claude
  at: 2026-12-11
---

# Decisions

## Taxonomy (2026-12-11)

- 7 categories from the round 20 taxonomy (accepted as researched): `pregnancy-and-baby`, `kids-and-teens`, `family-money-and-paperwork`, `weddings`, `relationships-and-marriage`, `senior-living-and-caregiving`, `pets`.
- Subcategories are the ones listed for `family` in the blog16 taxonomy research. Folder names use them as-is.

## Layout and URLs (2026-12-11)

- Files: `content/<category>/<subcategory>/<slug>.mdx`.
- Public URL: flat `/blog/<slug>/`, taken from frontmatter `slug`. Moving a post between categories does not change its URL.
- Listing URLs: `/blog/family/<category>/<subcategory>/`.

## Frontmatter (2026-12-11)

- Required: `title`, `description`, `slug`, `hub`, `category`, `subcategory`, `tags`, `type` (`pillar` or `supporting`), `tldr`, `author`, `published`, `updated`, `lastChecked`, `sources` (URLs), `ymyl`, `sensitive`.
- `tldr` is written by Claude Code at authoring time. No AI calls in CI.
- `sensitive: true` turns ads off on that page. Used on the dating and matrimonial safety post (sexual consent and sextortion content).

## YMYL (2026-12-11)

- The hub is not YMYL overall, but money, legal, senior-rights and child-finance posts are marked `ymyl: true`.
- YMYL posts carry a named author, a not-advice callout, a `lastChecked` date and primary sources (Income Tax Department, India Code, PIB, SEBI, RBI, IRDAI, NSI, PFRDA).
- Tax references use the Income-tax Act 2025 numbers with the old 1961 numbers next to them: clubbing s.64 to s.99, minor relief s.10(32) to Schedule III serial 17, gifts s.56(2)(x) to s.92(2)(m) and s.92(3), 80C to s.123, 80D to s.126, 80TTB to s.153. The 92, 99 and 126 mappings were seen in official text; 123, 153 and Schedule III serial 17 came from the official navigator plus secondary mappers, so re-check them against the Act PDF on the next review.

## MDX components used (2026-12-11)

- `<Callout type="not-advice|tip|warning" title="...">`, `<Chart spec={{...}} />`, `<ToolLink app="money|documents|images" tool="..." label="..." />`, and Mermaid code blocks.
- Tool slugs used (`income-tax`, `ssy`, `sip`, `term-cover`, `scss`, `merge`, `exif`) must exist in the apps or the shell must render a safe fallback. Not verified yet.

## Migration (2026-12-11)

- Owner rule: rewrite and merge everything, delete nothing before it is migrated, no topic banned.
- 10 library articles in `oriz-site/src/content/library/home-family/` and their 10 Rupee Realism duplicates in `personal-finance-encyclopedia/legacy` were merged into the pillar `family-money-paperwork-india`, except pocket money, which became its own post.
- `making-friends-in-your-20s` (10) was merged into `building-adult-friendships-boundaries-india`. `navigating-physical-relationships` (14 of 15; part 12 is in the style hub) was partly merged into `dating-matrimonial-safety-india`; 7 parts are `pending`.
- Rewrites drop the personal details in the old posts (the original reader's city, employer, age and orientation) and give general guidance.
- `guide-to-solo-intimacy` and `navigating-physical-relationships/part-3-safe-sex-101` are clinical sexual health and belong to the health hub. Part 3 is listed here as `pending` so it is not lost.
- Old URLs in `migration.json` are guesses. The Finalize stage adds 301 redirects; the redirect list
  builder lives in the umbrella `chirag127/oriz-guides`, not in this hub.
- The `oriz-site/...` paths above are historical source paths. The oriz-site repo was backed up and
  deleted on 2026-12-11.
