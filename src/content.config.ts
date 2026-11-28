import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    lang: z.enum(['ur', 'en']).default('ur'),
    translationSlug: z.string().optional(),
    title: z.string(),
    summary: z.string(),
    kicker: z.string(),
    desk: z.enum(['pakistan', 'economy', 'world', 'society', 'opinion']),
    authorSlug: z.enum(['tariq-usmani', 'malik-nadeem-ashiq-awan', 'log-studio-desk']),
    publishedAt: z.coerce.date(),
    readingMinutes: z.number(),
    featuredSlot: z.enum(['lead', 'sublead', 'standard']).default('standard'),
    isBreaking: z.boolean().default(false),
    heroImage: z.string(),
    heroCaption: z.string(),
    heroCredit: z.string(),
  }),
});

export const collections = { articles };
