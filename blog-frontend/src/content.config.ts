import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * Blog collection. Files live in src/content/blog and become the URL slug
 * from their filename. Anything under _drafts/ (or prefixed with _) is excluded
 * from the build, list, sitemap, and RSS.
 */
const blog = defineCollection({
  loader: glob({
    base: "./src/content/blog",
    pattern: ["**/*.{md,mdx}", "!**/_drafts/**", "!**/_*"],
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    /** Path under /public for the social share + hero image. */
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
  }),
});

export const collections = { blog };
