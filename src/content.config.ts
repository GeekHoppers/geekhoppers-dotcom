import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import type { Loader } from "astro/loaders";
import { z } from "astro/zod";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import type { CmsPost } from "./lib/cms";

const CMS_POSTS = new URL("./data/cms/posts.json", import.meta.url);

const blogSchema = z.object({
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
});

function readCmsPosts(): CmsPost[] {
  if (!existsSync(CMS_POSTS)) return [];
  return (JSON.parse(readFileSync(CMS_POSTS, "utf8")) as { posts?: CmsPost[] }).posts ?? [];
}

/**
 * Local markdown in src/content/blog plus posts published from the admin backend.
 * The backend commits published posts to src/data/cms/posts.json, so builds never need
 * the API to be awake. CMS posts win when a slug exists in both places.
 */
function blogLoader(): Loader {
  const local = glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" });
  return {
    name: "geekhoppers-blog",
    load: async (context) => {
      await local.load(context);
      const posts = readCmsPosts();
      for (const post of posts) {
        const data = await context.parseData({
          id: post.slug,
          data: {
            title: post.title,
            description: post.description,
            category: post.category,
            date: post.publishedAt,
            updated: post.updatedAt.slice(0, 10),
            readTime: post.readTime,
            author: post.author,
            cover: post.cover ?? undefined,
            coverAlt: post.coverAlt ?? undefined,
          },
        });
        context.store.set({
          id: post.slug,
          data,
          body: post.body,
          rendered: await context.renderMarkdown(post.body),
          digest: context.generateDigest(post.updatedAt + post.body),
        });
      }
      if (posts.length) context.logger.info(`loaded ${posts.length} posts from the CMS snapshot`);
      context.watcher?.add(fileURLToPath(CMS_POSTS));
    },
  };
}

const blog = defineCollection({
  loader: blogLoader(),
  schema: blogSchema,
});

export const collections = { blog };
