# Oriz Health

Static blog hub for <https://oriz.in/blog/health/>: sourced guides on health, fitness, mental health and healthcare access in India.

## Where this repo lives

- Repo: `chirag127/oriz-blog-health`.
- It is a Git submodule of the blog umbrella `chirag127/oriz-guides`, at `hubs/oriz-blog-health/`.
- `oriz-guides` is the `guides/` submodule of the top umbrella `chirag127/oriz-root` (home site, with `apps/` = `oriz-apps`, `guides/` = `oriz-guides`, `kit/` = `oriz-kit`).
- Shared blog assets (blog index, RSS, redirects, cross-hub checks, taxonomy) live in `oriz-guides`.

## Stack

Next.js static export with build-time MDX, the `oriz-kit` shell (vendored tarballs in `vendor/`), Pagefind search, and an assets-only Cloudflare Worker.

## Commands

```sh
pnpm install
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm check:budget
pnpm preview
```

Agent rules: `AGENTS.md`. Knowledge notes: `okf/index.md`.

## License

AGPL-3.0-or-later
