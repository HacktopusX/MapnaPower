type PageLike = {
  slug?: string | null;
  path?: string | null;
};

/** Public URL for a CMS page document. */
export function resolvePagePath(page: PageLike): string {
  const path = page.path?.trim();
  if (path) {
    return path.startsWith("/") ? path : `/${path}`;
  }

  const slug = page.slug?.trim();
  if (!slug || slug === "home") {
    return "/";
  }

  return `/${slug}`;
}
