// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

// Canonical host. Keep in sync with the <link rel="canonical"> currently deployed.
export const SITE = "https://www.youssefmalek.blog";

// https://astro.build/config
export default defineConfig({
  site: SITE,
  output: "static",
  adapter: vercel(),
  trailingSlash: "never",
  // 301s from the old underscore/ampersand slugs so existing links + the
  // previously-indexed URLs carry over to the new hyphenated slugs.
  redirects: {
    "/blog/time_series_an_introduction": "/blog/time-series-101",
    "/blog/patterns_that_persist": "/blog/patterns-that-persist",
    "/blog/microsoft_x_procore_experience_&_learnings": "/blog/double-internship",
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes("/blog/_drafts/"),
    }),
  ],
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    // Heading IDs are generated automatically by Astro; we reuse them for the TOC.
  },
});
