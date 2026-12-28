import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({
    base: './content',
    pattern: '**/*.{md,mdx}',
    generateId: ({ entry, data }) => {
      if (data.slug) return String(data.slug);
      return entry.replace(/^(\w+\/docs\/[^/]+\/)\[\d+\]/, '$1').replace(/\.mdx?$/, '');
    },
  }),
  schema: z.object({
    title: z.string(),
    order: z.number().default(0),
    description: z.string().optional(),
  }),
});

export const collections = { articles };
