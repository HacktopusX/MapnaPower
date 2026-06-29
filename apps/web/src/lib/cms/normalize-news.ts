import { resolveCmsString, type LocalizedValue } from "./resolve-string";
import type { CmsMedia, CmsNews } from "./types";

type RawCmsNews = {
  id?: unknown;
  title?: LocalizedValue;
  slug?: LocalizedValue;
  category?: LocalizedValue;
  publishedAt?: string | null;
  excerpt?: LocalizedValue;
  breakingNewsOnToast?: boolean | null;
  toastTag?: LocalizedValue;
  featuredImage?: CmsMedia | string | null;
  status?: string | null;
};

export function normalizeCmsNews(doc: RawCmsNews): CmsNews {
  return {
    id: String(doc.id ?? ""),
    title: resolveCmsString(doc.title),
    slug: resolveCmsString(doc.slug),
    category: resolveCmsString(doc.category),
    publishedAt: doc.publishedAt ?? null,
    excerpt: resolveCmsString(doc.excerpt) || null,
    breakingNewsOnToast: doc.breakingNewsOnToast ?? null,
    toastTag: resolveCmsString(doc.toastTag) || null,
    featuredImage: doc.featuredImage ?? null,
    status: doc.status ?? null,
  };
}
