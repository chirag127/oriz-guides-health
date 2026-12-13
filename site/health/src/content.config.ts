import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

// Frontmatter is validated by src/lib/posts.ts (valibot). The collection only compiles the MDX body.
const posts = defineCollection({
  loader: glob({
    pattern: '**/*.mdx',
    base: './content',
    generateId: ({ data }) => String(data.slug),
  }),
});

export const collections = { posts };
