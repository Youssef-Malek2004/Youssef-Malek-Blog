/** Rough reading-time estimate from raw markdown/MDX body. */
export function readingTime(body: string | undefined): string {
  if (!body) return "1 min read";
  const text = body
    .replace(/```[\s\S]*?```/g, " ") // code fences
    .replace(/<[^>]+>/g, " ") // jsx/html tags
    .replace(/[#*_>`~[\]()|-]/g, " "); // markdown punctuation
  const words = text.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 220));
  return `${minutes} min read`;
}
