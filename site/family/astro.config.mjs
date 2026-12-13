// @ts-check
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { remarkGlossary } from './src/lib/remark-glossary.ts';
import { remarkHubLinks, remarkMermaid } from './src/lib/remark-links.ts';

/** Reads every post slug from frontmatter so remarkHubLinks can rewrite /blog/<slug>/ links. */
/** @param {string} dir @returns {string[]} */
function postSlugs(dir) {
  /** @type {string[]} */
  const found = [];
  /** @param {string} current */
  const walk = (current) => {
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      const full = join(current, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.mdx')) {
        const slug = /^slug:\s*["']?([a-z0-9-]+)/m.exec(readFileSync(full, 'utf8'))?.[1];
        if (slug) found.push(slug);
      }
    }
  };
  walk(dir);
  return found;
}

// One static Worker mounted at oriz.in/blog/family/. wrangler.jsonc assets.base_path must match `base`.
export default defineConfig({
  site: 'https://oriz.in',
  base: '/blog/family',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  outDir: './out',
  markdown: {
    processor: unified({
      remarkPlugins: [
        remarkMermaid,
        [remarkHubLinks, { hub: 'family', postSlugs: postSlugs(join(process.cwd(), 'content')) }],
        remarkGlossary,
      ],
    }),
  },
  integrations: [react(), mdx()],
  vite: {
    plugins: [tailwindcss()],
    resolve: { alias: { '~': fileURLToPath(new URL('./src', import.meta.url)) } },
  },
});
