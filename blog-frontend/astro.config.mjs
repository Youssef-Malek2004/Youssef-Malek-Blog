// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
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
  integrations: [
    react(),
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
