import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    youtubeId: z.string().optional(),
    repo: z.url().optional(),
    cover: image().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
