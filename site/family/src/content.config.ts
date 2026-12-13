// The blog collection: every MDX file under content/. The entry id is the frontmatter slug.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// YAML may parse 2026-12-11 as a Date or keep it as a string; normalize to YYYY-MM-DD.
const isoDate = z
  .union([z.string(), z.date()])
  .transform((value) => (typeof value === 'string' ? value.slice(0, 10) : value.toISOString().slice(0, 10)));

const blog = defineCollection({
  loader: glob({
    pattern: '**/*.mdx',
    base: './content',
    generateId: ({ data }) => String(data.slug),
  }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9-]+$/),
    hub: z.literal('family'),
    category: z.string(),
    subcategory: z.string(),
    tags: z.array(z.string()).default([]),
    type: z.enum(['pillar', 'supporting']),
    tldr: z.string().min(1),
    author: z.string().min(1),
    published: isoDate,
    updated: isoDate,
    lastChecked: isoDate,
    sources: z.array(z.string().url()).default([]),
    ymyl: z.boolean(),
    sensitive: z.boolean(),
  }),
});

export const collections = { blog };
