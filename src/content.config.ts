import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
export const collections = {
  posts: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
    schema: z.object({
      title: z.string(), cover: z.string().optional(), category: z.string().default('未分类'), date: z.coerce.date(), summary: z.string(),
      tags: z.array(z.string()).default([]), draft: z.boolean().default(false),
    }),
  }),
};
