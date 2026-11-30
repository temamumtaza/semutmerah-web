import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const faq = z.array(z.object({ q: z.string(), a: z.string() })).default([]);

const programs = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/programs' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      title: z.string(), // judul halaman (H1)
      label: z.string(), // nama segmen singkat
      seoTitle: z.string(),
      description: z.string(),
      lede: z.string(),
      image: image(),
      imageAlt: z.string(),
      audiences: z.array(z.object({ name: z.string(), text: z.string() })),
      goals: z.array(z.object({ title: z.string(), text: z.string() })),
      rundown: z.object({ title: z.string(), items: z.array(z.object({ time: z.string(), item: z.string() })) }),
      activities: z.array(reference('activities')),
      priceFrom: z.number(),
      priceLabel: z.string(),
      priceUnit: z.string().default('orang'),
      faq,
    }),
});

const activities = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/activities' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      title: z.string(),
      category: z.string(),
      route: z.string(),
      seoTitle: z.string(),
      description: z.string(),
      summary: z.string(),
      image: image(),
      imagePosition: z.string().default('50% 50%'),
      imageAlt: z.string(),
      price: z.number(), // harga terendah (untuk kartu & schema)
      unit: z.string().default('orang'),
      fromPrice: z.boolean().default(false), // tampilkan "mulai" di depan harga
      tiers: z.array(z.object({ name: z.string(), detail: z.string().optional(), price: z.number(), unit: z.string().default('orang'), was: z.number().optional() })).default([]),
      includes: z.array(z.string()).default([]),
      note: z.string().optional(),
      facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      faq,
    }),
});

const locations = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/locations' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      title: z.string(),
      seoTitle: z.string(),
      description: z.string(),
      lede: z.string(),
      image: image(),
      imageAlt: z.string(),
      highlights: z.array(z.string()),
      activities: z.array(reference('activities')),
      venues: z
        .array(z.object({ name: z.string(), text: z.string(), image: image().optional(), chips: z.array(z.string()).default([]) }))
        .default([]),
    }),
});

const articles = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articles' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      image: image(),
      imageAlt: z.string(),
      category: z.string(),
      related: z.array(reference('programs')).default([]),
    }),
});

export const collections = { programs, activities, locations, articles };
