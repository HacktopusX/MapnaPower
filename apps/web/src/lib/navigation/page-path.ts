import { resolveCmsString, type LocalizedValue } from "@/lib/cms/resolve-string";

type PageLike = {
  slug?: LocalizedValue;
  path?: LocalizedValue | null;
};

/** Public URL for a CMS page document. */
export function resolvePagePath(page: PageLike): string {
  const path = resolveCmsString(page.path);
  if (path) {
    return path.startsWith("/") ? path : `/${path}`;
  }

  const slug = resolveCmsString(page.slug);
  if (!slug || slug === "home") {
    return "/";
  }

  return `/${slug}`;
}

