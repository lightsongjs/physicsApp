import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const chapters = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/chapters' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string(),
    color: z.string(), // Tailwind color like 'blue', 'purple', 'green'
    order: z.number(),
  }),
});

const sections = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/sections' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    chapter: z.string(), // Reference to chapter slug
    icon: z.string(),
    order: z.number(),
  }),
});

const topics = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/topics' }),
  schema: z.object({
    title: z.string(),
    symbol: z.string().optional(),
    icon: z.string(),
    formula: z.string().optional(),
    section: z.string(), // Reference to section slug
    order: z.number(),
  }),
});

const formulas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/formulas' }),
  schema: z.object({
    title: z.string(),
    formula: z.string(),
    variables: z.array(z.object({
      symbol: z.string(),
      name: z.string(),
      unit: z.string(),
    })),
    category: z.string(),
    order: z.number(),
  }),
});

const labs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/labs' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    difficulty: z.enum(['easy', 'medium', 'hard']),
    duration: z.string(),
    materials: z.array(z.string()),
    order: z.number(),
  }),
});

export const collections = { chapters, sections, topics, formulas, labs };
