import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Free-form, typed in Pages CMS. Blank boxes and repeats are dropped.
const tags = z
  .array(z.string().nullable())
  .nullish()
  .transform((list) => [...new Set((list ?? []).map((t) => t?.trim() ?? '').filter(Boolean))]);

const essays = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/essays' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      dek: z.string().default(''), // may be empty; then nothing is shown
      date: z.coerce.date(),
      tags,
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
      dek: z.string().default(''), // may be empty; then nothing is shown
      date: z.coerce.date(),
      tags,
      image: image().optional(), // one optional figure, shown after the text
      imageAlt: z.string().optional(),
      caption: z.string().optional(),
      thumbnail: image().optional(),
      // Optional "Related:" link in the sign-off, e.g. the Figma file a note is about.
      related: z.object({ label: z.string(), url: z.url() }).optional(),
      draft: z.boolean().default(false),
    }),
});

// Text for the home page, edited in Pages CMS. Post content never goes here.
const pages = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/pages' }),
  schema: ({ image }) =>
    z.object({
      headline: z.string(),
      intro: z.string(),
      byline: z.string().optional(),
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
      startHere: z.string().optional(),
      photo: image().optional(),
      about: z.string(),
      elsewhere: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
    }),
});

export const collections = { essays, notes, pages };
