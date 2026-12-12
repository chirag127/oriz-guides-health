# Oriz Health: agent instructions

Static blog hub for `oriz.in/blog/health/` (Health, fitness and wellbeing for India). YMYL hub: every post cites primary sources, shows a not-advice box and a last-checked date, and turns ads off when `sensitive: true`.

Read `okf/index.md` first for content rules, layout and commands.

## Location

- This repo (`chirag127/oriz-blog-health`) is a Git submodule of the blog umbrella `chirag127/oriz-guides`, at `hubs/oriz-blog-health/`.
- `chirag127/oriz-guides` is itself the `guides/` submodule of the top umbrella `chirag127/oriz-root` (home site, with `apps/` = `oriz-apps`, `guides/` = `oriz-guides`, `kit/` = `oriz-kit`).
- Shared blog assets (the `/blog/` index page, `/blog/rss.xml`, redirect list builder, cross-hub checks, taxonomy and blog rules, new-hub template) live in `oriz-guides`, not here.
- The hub builds on its own: it uses no relative paths outside this folder. Kit packages come from the tarballs in `vendor/`.

## Stack

- Next.js 16.5.1 static export (`output: 'export'`, `trailingSlash: true`, `basePath: '/blog/health'`).
- MDX via `@astrojs/mdx` with local remark plugins (Mermaid, glossary popovers, hub links, `<NotAdvice>` metadata). Shell from `@chirag127/oriz-shell` and `@chirag127/oriz-design` (file: links to oriz-kit); consent and ads still vendored.
- Pagefind search indexed into `out/pagefind/`.
- Assets-only Cloudflare Worker (`wrangler.jsonc`, `assets.base_path: "/blog/health"`, `not_found_handling: "404-page"`, `run_worker_first: false`, file count limit < 19,000).

## Commands

| Job | Command |
| --- | --- |
| Type-check | `npm run typecheck` |
| Lint and format | `npm run lint` / `npm run format` |
| Unit tests | `npm test` |
| Build, Pagefind and file-count check | `npm run build` |
| JS budget (300 KB gzip/page) | `npm run check:budget` |
| Local preview | `npm run preview` |
| Deploy | `npm run deploy` |
