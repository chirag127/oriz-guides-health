# Oriz Family blog hub

The family hub at `https://oriz.in/blog/family/`. It covers family money and paperwork, parenting,
weddings, relationships, senior care and pets in India.

## Where this repo lives

- Repo: `chirag127/oriz-blog-family`.
- It is a submodule at `hubs/oriz-blog-family/` in the blog umbrella `chirag127/oriz-guides`.
- `oriz-guides` is the `guides/` submodule of the top umbrella `chirag127/oriz-root` (the home site).
- Shared blog assets (the `/blog/` index, RSS, redirects, cross-hub checks) live in `oriz-guides`.

## Stack

Next.js 16 static export with fumadocs-mdx, deployed as one static Cloudflare Worker. The oriz-kit
packages come in as tarballs in `vendor/`.

## Commands

```sh
pnpm install
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm check:budget
pnpm check:files
pnpm test:e2e
```

See `AGENTS.md` and `okf/index.md` for rules and details.

## License

AGPL-3.0-or-later
