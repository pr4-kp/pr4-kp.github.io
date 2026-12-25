import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts: src/content/posts/<slug>.md  ->  /blog/posts/<slug>/
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
    tags: z.array(z.string()).default([]),
    math: z.boolean().default(false),
    draft: z.boolean().default(false),
    hidden: z.boolean().default(false),
    tldr: z.string().optional(),
  }),
});

// Standalone blog pages: src/content/pages/<slug>.md  ->  /blog/<slug>/
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date().optional(),
    author: z.string().optional(),
    math: z.boolean().default(false),
    aliases: z.array(z.string()).default([]),
  }),
});

// Course pages for classes you teach: src/content/teaching/<slug>.md  ->  /<slug>/
const teaching = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/teaching' }),
  schema: z.object({
    title: z.string(),
    course: z.string(),
    term: z.string(),
    role: z.string().default('GSI'),
    institution: z.string().default('UC Berkeley'),
    description: z.string().optional(),
    math: z.boolean().default(true),
    // Shown as a list of quick links at the top of the page.
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
  }),
});

export const collections = { posts, pages, teaching };
