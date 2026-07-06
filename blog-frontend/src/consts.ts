/** Site-wide constants used across metadata, JSON-LD, and the RSS feed. */
export const SITE_URL = "https://www.youssefmalek.blog";
export const SITE_TITLE = "Found in the Loop";
export const SITE_TAGLINE = "Found in the Loop | Youssef Malek";
export const SITE_DESCRIPTION =
  "A no-BS learning log by Youssef Malek. Explore ML, AI, and software growth through honest posts, projects, and reflections.";

export const AUTHOR = {
  name: "Youssef Malek",
  url: SITE_URL + "/about",
  twitter: "@youssefmalek",
  image: SITE_URL + "/My-New-Photo.png",
  sameAs: [
    "https://github.com/Youssef-Malek2004",
    "https://www.linkedin.com/in/youssef-malek",
  ],
} as const;

export const DEFAULT_OG_IMAGE = "/banner.png";

export const NAV_LINKS = [
  { label: "Blog", href: "/" },
  { label: "About", href: "/about" },
  { label: "Roadmap & Resources", href: "/roadmap" },
  { label: "FAQs", href: "/faqs" },
] as const;
