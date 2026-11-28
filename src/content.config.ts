import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const topic = z.enum(['HMI', 'Systems', 'Mobility']);

const essays = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/essays' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      dek: z.string(),
      date: z.coerce.date(),
      topic,
      cover: image().optional(),
      thumbnail: image().optional(),
      draft: z.boolean().default(false),
    }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      dek: z.string(),
      date: z.coerce.date(),
      topic,
      image: image().optional(), // one optional figure, shown after the text
      imageAlt: z.string().optional(),
      caption: z.string().optional(),
      thumbnail: image().optional(),
      // Optional "Related:" link in the sign-off, e.g. the Figma file a note is about.
      related: z.object({ label: z.string(), url: z.url() }).optional(),
      draft: z.boolean().default(false),
    }).refine((d) => !d.image || d.imageAlt, {
      message: 'Notes with an image need imageAlt (use "" only if the image is purely decorative).',
      path: ['imageAlt'],
    }),
});

export const collections = { essays, notes };
