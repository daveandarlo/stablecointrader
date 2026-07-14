import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guidesCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    updatedDate: z.date().optional(),
    author: z.string().default('StablecoinTrader'),
    image: z.string().optional(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    category: z.string().default('guides'),
  }),
});

const blogCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    updatedDate: z.date().optional(),
    author: z.string().default('StablecoinTrader'),
    image: z.string().optional(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    category: z.string().default('blog'),
  }),
});

const exchangesCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/exchanges' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    updatedDate: z.date().optional(),
    author: z.string().default('StablecoinTrader'),
    image: z.string().optional(),
    tags: z.array(z.string()).default([]),
    rating: z.number().min(1).max(5).optional(),
    url: z.string().optional(),
    pros: z.array(z.string()).optional(),
    cons: z.array(z.string()).optional(),
    fees: z.string().optional(),
    stablecoins: z.array(z.string()).optional(),
    featured: z.boolean().default(false),
    category: z.string().default('exchanges'),
  }),
});

const strategiesCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/strategies' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    updatedDate: z.date().optional(),
    author: z.string().default('StablecoinTrader'),
    image: z.string().optional(),
    tags: z.array(z.string()).default([]),
    difficulty: z.string().default('Beginner'),
    featured: z.boolean().default(false),
    category: z.string().default('strategies'),
  }),
});

export const collections = {
  guides: guidesCollection,
  blog: blogCollection,
  exchanges: exchangesCollection,
  strategies: strategiesCollection,
};
