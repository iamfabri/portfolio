import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per language per project: projects/{en,pt-br}/<slug>.md
const projects = defineCollection({
  loader: glob({ pattern: '{en,pt-br}/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z
      .strictObject({
        title: z.string().min(1),
        summary: z.string().min(1),
        kind: z.enum(['featured', 'small']),
        order: z.number().int(),
        status: z.string().optional(),
        image: image().optional(),
        /** Optional crop used on narrow screens. */
        imageNarrow: image().optional(),
        imageAlt: z.string().optional(),
        imageCaption: z.string().optional(),
        links: z.array(z.strictObject({ label: z.string(), url: z.url() })).default([]),
      })
      .refine((data) => !data.image || Boolean(data.imageAlt), {
        message: 'imageAlt is required when image is set',
        path: ['imageAlt'],
      })
      .refine((data) => data.kind !== 'small' || data.links.length > 0, {
        message: 'a small project needs a link',
        path: ['links'],
      }),
});

export const collections = { projects };
