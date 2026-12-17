---
type: Reference
description: How the family hub site is built, checked and deployed (Next.js 16 static export, fumadocs-mdx, static Worker at /blog/family).
tags: [site, build, deploy, nextjs, fumadocs, cloudflare]
generated:
  by: claude
  at: 2026-12-11
---

# Site build and deploy

## Location (2026-12-11)

- Checked out at `hubs/oriz-blog-family/` in `chirag127/oriz-guides` (blog umbrella), which sits at
  `guides/` in `chirag127/oriz-root` (top umbrella). Workspace path: `C:/ws/repos/own/public/oriz-in/guides/hubs/oriz-blog-family`.
- Builds are self-contained: no `../` paths to other repos. The kit is vendored as tarballs in `vendor/`.

## Stack (2026-12-11)

- Next.js 16.5.1 App Router, `output: 'export'`, `basePath: '/blog/family'`, `trailingSlash: true`, webpack build.
- fumadocs-mdx 16.1.1 uses the macro API: the collection is `lib/collection.ts` (`defineCollections` from
  `fumadocs-mdx/macro`, `async: false`). Global MDX plugins live in `source.config.ts`. There is no `.source/`
  folder and no `fumadocs-mdx` CLI in this version.
- Shell, SEO, consent and ads come from the vendored oriz-kit tarballs in `vendor/` (`file:` dependencies):
  layout 0.2.1, ads 0.2.0, consent 0.2.0, seo 0.2.0 (kit commit fd0c162). Layout 0.2.1 collapses the desktop
  sidebar to a 56 px rail that peeks a 256 px overlay on hover or focus, keeps the header search label on
  one line from md up, and loads Base UI tooltips in their own chunk.
- Delete `.next` before a build after a kit upgrade; a stale cache keeps old CSS.
- Tailwind 4 with `@tailwindcss/typography` for post bodies. System font. Light and dark from the kit theme script.

## URLs (2026-12-11)

- The hub is one Worker mounted at `oriz.in/blog/family/`. Posts are flat inside it: `/blog/family/<slug>/`.
- Listings: `/blog/family/<category>/`, `/<category>/<subcategory>/`, and `/page/<n>/` for page 2 and later.
- One catch-all route `app/[...segments]/page.tsx` renders posts and listings. A post slug that equals a
  category slug fails the build (`lib/posts.ts`).
- Content written as `/blog/<slug>/` is rewritten to `/blog/family/<slug>/` at build time by
  `remarkHubLinks` when the slug is a post in this hub. Links to other hubs stay as written.

## Build-time features (2026-12-11)

- TL;DR from frontmatter `tldr`. Related posts by shared tags and subcategory (`lib/related.ts`). No AI calls.
- Glossary popovers: `lib/glossary.ts` plus `lib/remark-glossary.ts` wrap the first use of each term in
  `<GlossaryTerm>`, which uses the native HTML popover (no JavaScript).
- FAQPage JSON-LD from the `## Frequently asked questions` section (`lib/faq.ts`).
- Mermaid code blocks become `<Mermaid>` (lazy, source shown without JavaScript). `<Chart>` renders a data table
  in HTML and loads recharts only near the viewport.
- Pagefind indexes `[data-pagefind-body]` (post articles) after the build into `out/pagefind/`.
- Ads: `<AdSlot>` only when the slot env var is set and never when frontmatter `sensitive: true`.
  `AdsProvider` uses `autoAds={false}`, so pages without a slot never load AdSense.

## MDX gotcha (2026-12-11)

- A bare `<=` or `<` followed by a digit or space breaks the MDX parser ("Unexpected character `=`").
  Write "or less" or `&lt;=` instead.

## Commands and checks

| Job | Command | Healthy output |
| --- | --- | --- |
| Types | `pnpm typecheck` | exit 0 |
| Lint | `pnpm lint` | `Checked N files ... No fixes applied.` |
| Unit tests | `pnpm test` | `Test Files 2 passed (2)` |
| Build | `pnpm build` | `postbuild: no unprefixed /_next/ URLs; Pagefind index in out/pagefind.` |
| JS budget | `pnpm check:budget` | `Budget OK (limit 300 KB gzip per page, N pages)` |
| File cap | `pnpm check:files` | `File count OK: N files in out/ (limit 19000).` |
| E2E | `pnpm test:e2e` | `N passed` (serves `out/` on port 4336) |

## Deploy

- `wrangler.jsonc`: assets only, `assets.base_path` `/blog/family`, `not_found_handling` `404-page`, no `main`.
- `.github/workflows/deploy.yml` deploys on push to `main` with repo secrets `CLOUDFLARE_API_TOKEN` and
  `CLOUDFLARE_ACCOUNT_ID`. Preview: `https://oriz-blog-family.whyiswhen.workers.dev/blog/family/`.
- The Finalize stage adds the `oriz.in/blog/family*` routes. This repo does not.

## Astro 7 migration (2026-12-12)

- The site moved from Next.js 16 and fumadocs-mdx to Astro 7.5.1 (static, `base: '/blog/family'`, `outDir: out`).
  The sections above that name Next.js, fumadocs, pnpm, Pagefind and the vendored kit tarballs are out of date.
- Shell and tokens come from `@chirag127/oriz-shell` and `@chirag127/oriz-design` (`file:../../../../../../../oriz-misc/subs/oriz-kit/packages/...`), the same look as oriz-finance.
- Posts load through the content collection in `src/content.config.ts` (entry id is the frontmatter slug).
  Remark plugins (mermaid, hub links, glossary) run through `markdown.processor: unified(...)` in `astro.config.mjs`.
- Commands: `npm run typecheck`, `lint`, `test`, `build`, `check:files`. Install needs the `@astrojs/language-server` override in `package.json`.
- Not yet ported: Pagefind search, ad slots, the 300 KB JS budget script.
