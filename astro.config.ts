import { fileURLToPath } from 'node:url';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { getAllPosts } from './src/lib/posts';
import { remarkHubLinks } from './src/lib/remark-links';
import { remarkGlossary, remarkMermaid, remarkNotAdviceMeta } from './src/lib/remark-plugins';

// Served by the oriz-blog-health Worker with assets.base_path "/blog/health" (wrangler.jsonc).
// `base` puts every link and asset URL under that folder; the build output itself has no prefix folder.
const slugs = new Set(getAllPosts().map((post) => post.slug));

export default defineConfig({
  site: 'https://oriz.in',
  base: '/blog/health',
  output: 'static',
  outDir: './out',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: {
    processor: unified({
      remarkPlugins: [[remarkHubLinks, { slugs }], remarkMermaid, remarkNotAdviceMeta, remarkGlossary],
    }),
  },
  integrations: [react(), mdx()],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
  },
});
