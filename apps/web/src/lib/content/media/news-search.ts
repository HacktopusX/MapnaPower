import type { NewsSector } from "./news";

export type NewsSearchSort = "relevance" | "newest" | "oldest";

export type NewsSearchFilters = {
  q?: string;
  category?: string;
  sector?: NewsSector | "all";
  dateFrom?: string;
  dateTo?: string;
  sort?: NewsSearchSort;
  page?: number;
  limit?: number;
};

export type NewsSearchResult = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  sector?: NewsSector;
  publishedAt: string;
  imageUrl: string;
  href: string;
  score: number;
};

export type NewsSearchFacets = {
  categories: string[];
  sectors: { id: NewsSector; label: string }[];
};

export type NewsSearchResponse = {
  results: NewsSearchResult[];
  total: number;
  page: number;
  limit: number;
  facets: NewsSearchFacets;
};

export function buildNewsSearchUrl(filters: NewsSearchFilters): string {
  const params = new URLSearchParams();

  if (filters.q?.trim()) params.set("q", filters.q.trim());
  if (filters.category) params.set("category", filters.category);
  if (filters.sector && filters.sector !== "all") params.set("sector", filters.sector);
  if (filters.dateFrom) params.set("dateFrom", filters.dateFrom);
  if (filters.dateTo) params.set("dateTo", filters.dateTo);
  if (filters.sort && filters.sort !== "relevance") params.set("sort", filters.sort);
  if (filters.page && filters.page > 1) params.set("page", String(filters.page));

  const query = params.toString();
  return query ? `/media/news/search?${query}` : "/media/news/search";
}