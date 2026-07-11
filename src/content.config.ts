import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date(),
    readTime: z.string(),
    author: z.string(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    aliases: z.array(z.string()).optional(),
  }),
});

export const collections = { blog };