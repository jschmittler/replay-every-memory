import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    slug: z.string(),
    order: z.number().int(),
    title: z.string(),
    excerpt: z.string(),
    category: z.string(),
    milestone_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    milestone_end_date: z.string().optional(),
    display_date: z.string(),
    retrospective_label: z.literal('Retrospective production note'),
    retrospective: z.literal(true),
    author: z.string(),
    author_role: z.string(),
    reading_minutes: z.number().positive(),
    seo_description: z.string(),
    publication_status: z.string(),
    // Set only at the real publication event; milestone dates are never publication dates.
    published_at: z.string().datetime({ offset: true }).nullable(),
    external_links: z.array(z.object({ label: z.string(), url: z.string().url() })).optional(),
  }),
});

export const collections = { blog };
