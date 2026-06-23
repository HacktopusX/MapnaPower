/** Public URL path for a CMS news article. */
export function newsArticlePath(slug: string): string {
  const trimmed = slug.trim().replace(/^\/+/, "").replace(/\/+$/, "");
  return `/media/news/${trimmed}`;
}
