import type { NewsSector } from "./newsContent";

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

export function parseNewsSearchParams(
  searchParams: Record<string, string | string[] | undefined>,
): NewsSearchFilters {
  const read = (key: string) => {
    const value = searchParams[key];
    return Array.isArray(value) ? value[0] : value;
  };

  const sort = read("sort");
  const sector = read("sector");

  return {
    q: read("q") ?? "",
    category: read("category") ?? undefined,
    sector:
      sector && sector !== "all" && isNewsSector(sector) ? sector : sector === "all" ? "all" : undefined,
    dateFrom: read("dateFrom") ?? undefined,
    dateTo: read("dateTo") ?? undefined,
    sort: sort === "newest" || sort === "oldest" || sort === "relevance" ? sort : undefined,
    page: Number(read("page")) || 1,
    limit: Number(read("limit")) || 12,
  };
}

function isNewsSector(value: string): value is NewsSector {
  return ["power", "oil-gas", "rail", "rd", "corporate"].includes(value);
}
