import "server-only";

import { resolveNewsFeaturedImageUrl } from "@/lib/cms/media";
import type { CmsNews } from "@/lib/cms/types";
import {
  NEWS_ARTICLES,
  newsImageUrl,
  SECTOR_FILTERS,
  type NewsSector,
} from "@/lib/content/media/news";
import type {
  NewsSearchFacets,
  NewsSearchFilters,
  NewsSearchResponse,
  NewsSearchResult,
} from "@/lib/content/media/news-search";
import { DEFAULT_LOCALE, type Locale } from "@mapna/config/i18n";

import { getPublishedNewsArticles } from "@/lib/cms/payload";

type SearchableItem = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  sector?: NewsSector;
  publishedAt: string;
  location?: string;
  bodyText: string;
  imageSeed?: string;
  cmsArticle?: CmsNews;
};

const SECTOR_LABELS = Object.fromEntries(
  SECTOR_FILTERS.filter((filter) => filter.id !== "all").map((filter) => [filter.id, filter.label]),
) as Record<NewsSector, string>;

function normalizeDate(iso: string | null | undefined): string {
  if (!iso) return "";
  return iso.slice(0, 10);
}

function buildSearchableItems(cmsNews: CmsNews[]): SearchableItem[] {
  const bySlug = new Map<string, SearchableItem>();

  for (const article of NEWS_ARTICLES) {
    bySlug.set(article.slug, {
      slug: article.slug,
      title: article.title,
      excerpt: article.excerpt,
      category: article.category,
      sector: article.sector,
      publishedAt: article.publishedAt,
      location: article.location,
      bodyText: article.body.join(" "),
      imageSeed: article.imageSeed,
    });
  }

  for (const cms of cmsNews) {
    const existing = bySlug.get(cms.slug);
    if (existing) {
      existing.cmsArticle = cms;
      if (cms.publishedAt) {
        existing.publishedAt = normalizeDate(cms.publishedAt);
      }
      if (cms.excerpt?.trim()) {
        existing.excerpt = cms.excerpt;
      }
      continue;
    }

    bySlug.set(cms.slug, {
      slug: cms.slug,
      title: cms.title,
      excerpt: cms.excerpt ?? "",
      category: cms.category,
      publishedAt: normalizeDate(cms.publishedAt),
      bodyText: cms.excerpt ?? "",
      cmsArticle: cms,
    });
  }

  return Array.from(bySlug.values());
}

function tokenizeQuery(query: string): string[] {
  return query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
}

function scoreItem(item: SearchableItem, terms: string[]): number {
  if (terms.length === 0) return 1;

  const haystack = [
    item.title,
    item.excerpt,
    item.category,
    item.location ?? "",
    item.bodyText,
    item.sector ? SECTOR_LABELS[item.sector] : "",
  ]
    .join(" ")
    .toLowerCase();

  let score = 0;

  for (const term of terms) {
    if (!haystack.includes(term)) return 0;

    const title = item.title.toLowerCase();
    const excerpt = item.excerpt.toLowerCase();
    const category = item.category.toLowerCase();

    if (title.includes(term)) score += 12;
    if (category.includes(term)) score += 6;
    if (excerpt.includes(term)) score += 4;
    if (item.bodyText.toLowerCase().includes(term)) score += 2;
    if (item.location?.toLowerCase().includes(term)) score += 3;
  }

  return score;
}

function resolveImageUrl(item: SearchableItem): string {
  if (item.cmsArticle) {
    return resolveNewsFeaturedImageUrl(item.cmsArticle, 640, 360);
  }

  return newsImageUrl(item.imageSeed ?? item.slug, 640, 360);
}

function matchesDateRange(publishedAt: string, dateFrom?: string, dateTo?: string): boolean {
  if (!publishedAt) return !dateFrom && !dateTo;
  if (dateFrom && publishedAt < dateFrom) return false;
  if (dateTo && publishedAt > dateTo) return false;
  return true;
}

function buildFacets(items: SearchableItem[]): NewsSearchFacets {
  const categories = [...new Set(items.map((item) => item.category).filter(Boolean))].sort(
    (a, b) => a.localeCompare(b),
  );

  const sectors = SECTOR_FILTERS.filter(
    (filter): filter is { id: NewsSector; label: string } => filter.id !== "all",
  ).map((filter) => ({
    id: filter.id,
    label: filter.label,
  }));

  return { categories, sectors };
}

function searchNewsItems(
  items: SearchableItem[],
  filters: NewsSearchFilters,
): { results: NewsSearchResult[]; total: number } {
  const terms = tokenizeQuery(filters.q ?? "");
  const sector = filters.sector ?? "all";
  const sort = filters.sort ?? (terms.length > 0 ? "relevance" : "newest");
  const page = Math.max(1, filters.page ?? 1);
  const limit = Math.min(50, Math.max(1, filters.limit ?? 12));

  const filtered = items.filter((item) => {
    if (sector !== "all" && item.sector !== sector) return false;
    if (filters.category && item.category !== filters.category) return false;
    if (!matchesDateRange(item.publishedAt, filters.dateFrom, filters.dateTo)) return false;

    const score = scoreItem(item, terms);
    return score > 0;
  });

  const ranked: NewsSearchResult[] = filtered
    .map((item) => ({
      item,
      score: scoreItem(item, terms),
    }))
    .sort((a, b) => {
      if (sort === "newest") {
        return b.item.publishedAt.localeCompare(a.item.publishedAt);
      }
      if (sort === "oldest") {
        return a.item.publishedAt.localeCompare(a.item.publishedAt);
      }
      if (b.score !== a.score) return b.score - a.score;
      return b.item.publishedAt.localeCompare(a.item.publishedAt);
    })
    .map(({ item, score }) => ({
      slug: item.slug,
      title: item.title,
      excerpt: item.excerpt,
      category: item.category,
      sector: item.sector,
      publishedAt: item.publishedAt,
      imageUrl: resolveImageUrl(item),
      href: `/media/news/${item.slug}`,
      score,
    }));

  const total = ranked.length;
  const start = (page - 1) * limit;

  return {
    results: ranked.slice(start, start + limit),
    total,
  };
}

export async function searchNews(
  filters: NewsSearchFilters,
  locale: Locale = DEFAULT_LOCALE,
): Promise<NewsSearchResponse> {
  const cmsNews = await getPublishedNewsArticles(locale);
  const items = buildSearchableItems(cmsNews);
  const { results, total } = searchNewsItems(items, filters);

  return {
    results,
    total,
    page: Math.max(1, filters.page ?? 1),
    limit: Math.min(50, Math.max(1, filters.limit ?? 12)),
    facets: buildFacets(items),
  };
}
