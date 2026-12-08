import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ base: './src/content/articles', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    titleEn: z.string().optional(),
    order: z.number().default(0),
    legacy: z.string().optional(),
    description: z.string().optional(),
  }),
});

export const collections = { articles };
