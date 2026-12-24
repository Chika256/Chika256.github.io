import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        summary: z.string(),
        stack: z.array(z.string()).min(1),
        highlight: z.string(),
        label: z.string().optional(),
        repo: z.url().optional(),
        devpost: z.url().optional(),
        demo: z.url().optional(),
        video: z.string().startsWith('/videos/').optional(),
        walkthrough: image().optional(), // animated image, played on request
        privateCode: z.boolean(),
        image: image(),
        imageAlt: z.string(),
        featured: z.boolean(),
        order: z.number(),
        category: z.enum(['software', 'data']).optional(), // shown as software when missing
      })
      .refine((p) => !(p.privateCode && p.repo), {
        message: 'A project with privateCode: true must not have a repo link.',
      }),
});

export const collections = { projects };
