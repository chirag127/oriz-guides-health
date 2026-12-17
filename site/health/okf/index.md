---
okf_version: "0.3"
title: Oriz health blog knowledge
description: Content layout, frontmatter contract, MDX components and migration state for the health hub (oriz.in/blog/health/).
license: "AGPL-3.0-or-later"
---

# Oriz health blog knowledge

- [Decisions](decisions.md): taxonomy, frontmatter, YMYL and sensitive rules, MDX components the shell must provide, migration choices and what is still pending.
- [Site](site.md): Astro 7 static site, build-time MDX, ads and consent, Worker hosting, commands and gotchas.

## Location (2026-12-11)

- Repo `chirag127/oriz-blog-health`, a submodule of the blog umbrella `chirag127/oriz-guides` at `hubs/oriz-blog-health/`.
- `oriz-guides` sits under the top umbrella `chirag127/oriz-root` as `guides/` (next to `apps/` = `oriz-apps` and `kit/` = `oriz-kit`).
- Cross-hub assets (blog index, RSS, redirects, cross-hub checks, taxonomy and blog rules) are in `oriz-guides`.

## Layout

- Posts: `content/<category>/<subcategory>/<slug>.mdx`. Post URLs are flat: `/blog/<slug>/`, from frontmatter `slug`.
- Migration ledger: `migration.json` at the repo root. One row per old file, with `status` `migrated`, `merged` or `pending`.
- The site shell (Next.js) lives in `app/`, `components/` and `lib/` (see `site.md`). Content stays under `content/`.
