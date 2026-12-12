---
type: Reference
description: How the health hub site is built, served and deployed (Astro 7 static site, build-time MDX, assets-only Worker), with commands and known gaps.
tags: [site, nextjs, mdx, cloudflare, commands]
generated:
  by: claude
  at: 2026-12-11
---

# Site build and deploy

## Architecture (2026-12-11)

- Next.js 16.5.1 static export, `basePath: '/blog/health'`, `trailingSlash: true`. One catch-all route (`app/[...slug]/page.tsx`) serves flat posts (`/blog/health/<slug>/`), category and subcategory listings and `/page/<n>/` pagination (12 per page). Routing logic is in `lib/routes.ts`.
- Posts are read and validated at build time by `lib/posts.ts` (valibot schema for the frontmatter contract in `decisions.md`). A wrong folder, unknown subcategory or duplicate slug fails the build.
- MDX compiles at build time with `@mdx-js/mdx` plus `fumadocs-core` plugins (`remarkGfm`, `remarkHeading` for heading ids and the TOC). Local remark plugins: `remarkHubLinks` (rewrites `/blog/<slug>/` to `/blog/health/<slug>/`), `remarkMermaid`, `remarkNotAdviceMeta` (adds author and last-checked date), `remarkGlossary` (first use of each term in `lib/glossary.ts` gets a native HTML popover, no JS).
- Fumadocs UI and fumadocs-mdx are not used. fumadocs-mdx 16.1 needs a bundler collection setup, and the round 18 build measured about 292 KB first-load JS for Fumadocs UI, which leaves no room under the 300 KB budget next to the kit shell [LIKELY]. The layout is the oriz-kit shell instead: header with oriz.in sections and the settings gear, left sidebar with categories and subcategories, right sidebar TOC (from 1280px) and an in-content "Contents" box.
- Kit shell `@chirag127/layout` 0.2.1 (2026-12-11): the desktop sidebar collapses to a 56 px rail and peeks a 256 px overlay on hover or keyboard focus without moving `main`, and the header search label stays on one line without a local CSS workaround [VERIFIED in a browser]. The hub has no runtime AI: TL;DR is frontmatter, so it does not use `@chirag127/oz-ai` or `@chirag127/ai-settings`.
- Charts: data table in static HTML, recharts loads only near the viewport. Mermaid loads only near the viewport, source text is shown until then.
- Ads: `components/ads/PageAds.tsx`. Pages with `sensitive: true` (and listings that show a sensitive post) render no `AdsProvider`, so the AdSense script is never requested. Ads also need `NEXT_PUBLIC_ADS_ENABLED`, `NEXT_PUBLIC_ADSENSE_CLIENT` and `NEXT_PUBLIC_ADSENSE_SLOT_INPAGE`, which are not set yet, so no ads show anywhere today.
- Consent and analytics: `@chirag127/consent` banner; analytics IDs come from `NEXT_PUBLIC_*` env vars (not set yet).
- SEO: kit `buildMetadata` (canonical `https://oriz.in/blog/health/...`), JSON-LD Article, BreadcrumbList and FAQPage (only from a visible `## Frequently asked questions` / `## Common questions` section), `sitemap.xml`. robots.txt belongs to the oriz.in root.
- Search: Pagefind indexes only `[data-pagefind-body]` (post articles) into `out/pagefind/`.

## Repo location (2026-12-11)

- Submodule of `chirag127/oriz-guides` at `hubs/oriz-blog-health/`; `oriz-guides` is the `guides/` submodule of `chirag127/oriz-root`.
- No script, config or CI step uses a path outside this folder (checked after the move into the umbrella). The kit packages are the tarballs in `vendor/`, built from `oriz-kit`.

## Hosting (2026-12-11)

- Worker `oriz-blog-health`, assets only: no `main`, `run_worker_first: false`, `not_found_handling: "404-page"`, `assets.base_path: "/blog/health"`.
- Preview: <https://oriz-blog-health.whyiswhen.workers.dev/blog/health/> [VERIFIED 200]. oriz.in routes are added by the Finalize stage, not here.
- `scripts/check-files.ts` fails the build above 19,000 output files (834 on 2026-12-11).
- GitHub Actions: `ci.yml` (typecheck, lint, test, build, budget) and `deploy.yml` (same, then `wrangler deploy` with repo secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`).

## Commands

| Job | Command | Healthy output |
| --- | --- | --- |
| Type-check | `pnpm typecheck` | exit 0 |
| Lint | `pnpm lint` | `No fixes applied.` |
| Tests | `pnpm test` | `Tests  12 passed` |
| Build | `pnpm build` | `File count OK: ... (limit 19000).` |
| JS budget | `pnpm check:budget` | `Budget OK (limit 300 KB gzip per page, N pages)` |
| Preview | `pnpm preview` | `http://127.0.0.1:4330/blog/health/` |

## Gotchas

- On this PC, `pnpm install` hung for 15+ minutes while about 25 other agents ran installs on the shared store. A private store worked in 4 minutes: `pnpm install --store-dir %TEMP%/pnpm-store-health`.
- Posts may link to health slugs that are not written yet; the link points at a 404 until the post exists (see the broken-link check in the build report).
