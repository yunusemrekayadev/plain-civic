import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { locales, topics } from './domain/taxonomy.ts';
import { sourceKeys } from './site/sources.ts';

const stableId = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const terms = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/terms' }),
  schema: z.object({
    key: stableId,
    locale: z.enum(locales),
    slug: stableId,
    topic: z.enum(topics),
    title: z.string().trim().min(2).max(80),
    summary: z.string().trim().min(20).max(220),
    aliases: z.array(z.string().trim().min(2).max(60)).max(12),
    related: z.array(stableId).min(1).max(4),
    sources: z.array(z.enum(sourceKeys)).min(1).max(4),
  }),
});
export const collections = { terms };
