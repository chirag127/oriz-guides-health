---
type: Reference
description: Decisions behind the health hub content (taxonomy, frontmatter, YMYL, MDX components, migration).
tags: [decisions, content, ymyl, migration, mdx]
generated:
  by: claude
  at: 2026-12-11
---

# Decisions

## Taxonomy (2026-12-11)

- 8 categories and 49 subcategories from the 16-hub taxonomy research (round 21): conditions-and-prevention, nutrition-and-weight, fitness-and-training, sports-and-performance, mental-health, yoga-meditation-and-spirituality, womens-and-mens-health, healthcare-access-and-costs.
- Folder path is `content/<category>/<subcategory>/<slug>.mdx`. URLs stay flat at `/blog/<slug>/`.
- Boundaries: health insurance belongs to the banking hub; pregnancy and child health to family; beauty and skin to style; films and series to leisure.

## Frontmatter contract (2026-12-11)

Every post has: `title`, `description`, `slug`, `hub` (`health`), `category`, `subcategory`, `tags`, `type` (`pillar` or `supporting`), `tldr` (written by Claude), `author` (`Chirag Singhal`), `published`, `updated`, `lastChecked`, `ymyl` (bool), `sensitive` (bool), `sources` (URL list).

- `sensitive: true` turns ads off on that page. It is set for mental health, prescription-drug law and weight-loss medicine posts (the former high-risk topics, round 21 decision).
- `sensitive: false` for scheme and generic-medicine guides, which carry no drug-use or crisis content.
- Every post is `ymyl: true` and shows a not-advice box and the last-checked date.

## MDX components the shell must provide (2026-12-11)

| Component | Props used | Purpose |
| --- | --- | --- |
| `<NotAdvice kind="medical" />` | `kind`: `medical`, `medical-legal` | "General information, not medical advice" box with author and last-checked date |
| `<CrisisBox region="IN" />` | `region` | Crisis lines (Tele-MANAS 14416, 112) at the top of mental health pages |
| `<Callout type title>` | `type`: `info`, `tip`, `warning` | Highlighted note; children are Markdown |
| `<ToolLink app tool />` | used: `documents/merge`, `images/compress`, `money/sip` | Link card to an oriz.in app tool |
| `<Chart type title unit data x y source />` | `type="bar"`, `data` is an array of `{label, value}` | Lazy chart (recharts) |
| fenced `mermaid` blocks | none | Diagrams |

All five posts compile with `@mdx-js/mdx` 3.1.0 plus `remark-frontmatter` (0 errors, 2026-12-11).

## Writing rules (2026-12-11)

- No dosing, no buying guides, no product rankings for prescription drugs. Explain evidence, law and risks.
- Primary sources first: PIB, MoHFW, NHA, CDSCO, India Code, ICMR, NEJM, Lancet, WHO, NICE.
- Claims seen only in search snippets are tagged `[LIKELY]` inline until checked against the full page.
- Old helpline numbers are replaced with numbers from official lists (DEPwD helpline page, Tele-MANAS).

## Migration (2026-12-11)

- Sources: `oriz-site/content/blog` health series (the `oriz-site` repo was backed up and deleted on 2026-12-11). The `oriz-site/src/content/library` and `personal-finance-encyclopedia/legacy` health-named items are insurance articles and belong to the banking hub, so none are listed here.
- `navigating-physical-relationships` (15) belongs to family and `blog-skin-brightening` (18) to style; they are not in this ledger.
- 177 rows: 54 merged into the 5 new posts, 123 pending. Nothing is migrated as is.
- Pending groups (123 files): `bipolar-medicines` (28), `substance-use-education-india` (55), `drugs-of-abuse-reference` (11), `guide-to-solo-intimacy` (10), `suicide-in-cinema` film lists for the leisure hub (9), Bhubaneswar hospital detail (4), state detail from `india-free-healthcare-guide` (3), and `weight-loss-guide` parts 1, 2 and 6 (3).
- Do not delete any source file until its row is `merged` or `migrated`.
