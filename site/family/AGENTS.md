# Oriz Family blog hub: agent instructions

Family hub at `oriz.in/blog/family/`. Astro 7 static site (oriz-shell and oriz-design from oriz-kit), one static Cloudflare
Worker. Read `okf/index.md` first: `okf/site.md` has the build, URLs, checks and deploy; `okf/decisions.md`
has the content rules.

## Location

- Repo `chirag127/oriz-blog-family`, checked out as a submodule at `hubs/oriz-blog-family/` in the blog
  umbrella `chirag127/oriz-guides`. That umbrella is itself the `guides/` submodule of the top umbrella
  `chirag127/oriz-root` (home site, with `apps/` = oriz-apps and `kit/` = oriz-kit).
- Shared blog assets (the `/blog/` index, `/blog/rss.xml`, redirects, cross-hub checks, taxonomy and blog
  rules, new-hub template) live in oriz-guides, not here. Read the umbrella `AGENTS.md` for cross-hub work.
- This hub has no relative paths to sibling repos. The kit comes in as tarballs in `vendor/`.
- Commit and push here first, then bump the pointer in oriz-guides.

## Commands

Run `npm run typecheck`, `lint`, `test`, `build`, `check:files` and
`test:e2e` (after a build). Healthy output is listed in `okf/site.md`.

## Rules

- Posts are `content/<category>/<subcategory>/<slug>.mdx`; categories and subcategories must exist in
  `lib/taxonomy.ts`. Never write a bare `<=` or `<` before a digit in MDX.
- `sensitive: true` must keep ads off. No runtime AI. No sticky UI.
- Deploy only to workers.dev here; routes on oriz.in are added by the Finalize stage.
- Pin exact versions. Commit only your own paths.
