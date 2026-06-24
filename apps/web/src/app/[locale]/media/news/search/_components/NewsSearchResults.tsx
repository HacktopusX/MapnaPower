"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";

import { ArrowLink, ScrollReveal } from "@mapna/ui";

import { formatNewsDate } from "@/lib/content/media/news";
import {
  buildNewsSearchUrl,
  type NewsSearchFacets,
  type NewsSearchFilters,
  type NewsSearchResult,
  type NewsSearchSort,
} from "@/lib/content/media/news-search";

const EMPTY_FACETS: NewsSearchFacets = {
  categories: [],
  sectors: [],
};

const SORT_OPTIONS: { value: NewsSearchSort; label: string }[] = [
  { value: "relevance", label: "Relevance" },
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
];

const PAGE_SIZE = 12;

function readFilters(searchParams: URLSearchParams): NewsSearchFilters {
  const sector = searchParams.get("sector");

  return {
    q: searchParams.get("q") ?? "",
    category: searchParams.get("category") ?? undefined,
    sector:
      sector && sector !== "all" && ["power", "oil-gas", "rail", "rd", "corporate"].includes(sector)
        ? (sector as NewsSearchFilters["sector"])
        : sector === "all"
          ? "all"
          : undefined,
    dateFrom: searchParams.get("dateFrom") ?? undefined,
    dateTo: searchParams.get("dateTo") ?? undefined,
    sort:
      searchParams.get("sort") === "newest" ||
      searchParams.get("sort") === "oldest" ||
      searchParams.get("sort") === "relevance"
        ? (searchParams.get("sort") as NewsSearchSort)
        : undefined,
    page: Number(searchParams.get("page")) || 1,
    limit: PAGE_SIZE,
  };
}

export function NewsSearchResults() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const filters = useMemo(() => readFilters(searchParams), [searchParams]);

  const [query, setQuery] = useState(filters.q ?? "");
  const [category, setCategory] = useState(filters.category ?? "");
  const [sector, setSector] = useState<NewsSearchFilters["sector"]>(filters.sector ?? "all");
  const [dateFrom, setDateFrom] = useState(filters.dateFrom ?? "");
  const [dateTo, setDateTo] = useState(filters.dateTo ?? "");
  const [sort, setSort] = useState<NewsSearchSort>(filters.sort ?? "relevance");
  const [results, setResults] = useState<NewsSearchResult[]>([]);
  const [total, setTotal] = useState(0);
  const [facets, setFacets] = useState<NewsSearchFacets>(EMPTY_FACETS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setQuery(filters.q ?? "");
    setCategory(filters.category ?? "");
    setSector(filters.sector ?? "all");
    setDateFrom(filters.dateFrom ?? "");
    setDateTo(filters.dateTo ?? "");
    setSort(filters.sort ?? "relevance");
  }, [filters]);

  useEffect(() => {
    const controller = new AbortController();

    async function runSearch() {
      setLoading(true);

      const params = new URLSearchParams();
      if (filters.q?.trim()) params.set("q", filters.q.trim());
      if (filters.category) params.set("category", filters.category);
      if (filters.sector && filters.sector !== "all") params.set("sector", filters.sector);
      if (filters.dateFrom) params.set("dateFrom", filters.dateFrom);
      if (filters.dateTo) params.set("dateTo", filters.dateTo);
      if (filters.sort) params.set("sort", filters.sort);
      params.set("page", String(filters.page ?? 1));
      params.set("limit", String(PAGE_SIZE));

      try {
        const res = await fetch(`/api/search/news?${params.toString()}`, {
          signal: controller.signal,
        });

        if (!res.ok) return;

        const json = (await res.json()) as {
          results: NewsSearchResult[];
          total: number;
          facets: NewsSearchFacets;
        };

        setResults(json.results);
        setTotal(json.total);
        setFacets(json.facets);
      } catch (error) {
        if ((error as Error).name !== "AbortError") {
          console.warn("[search] Results fetch failed:", error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void runSearch();

    return () => controller.abort();
  }, [filters]);

  const applyFilters = useCallback(
    (next: Partial<NewsSearchFilters>) => {
      router.push(
        buildNewsSearchUrl({
          q: next.q ?? filters.q,
          category: next.category ?? filters.category,
          sector: next.sector ?? filters.sector,
          dateFrom: next.dateFrom ?? filters.dateFrom,
          dateTo: next.dateTo ?? filters.dateTo,
          sort: next.sort ?? filters.sort,
          page: next.page ?? 1,
          limit: PAGE_SIZE,
        }),
      );
    },
    [filters, router],
  );

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    applyFilters({
      q: query,
      category: category || undefined,
      sector,
      dateFrom: dateFrom || undefined,
      dateTo: dateTo || undefined,
      sort,
      page: 1,
    });
  };

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const currentPage = filters.page ?? 1;

  return (
    <section className="news-search-page bg-bg-light py-16 md:py-24">
      <div className="container-content">
        <div className="about-section-title mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Media &amp; News</p>
          <h1 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-extrabold uppercase tracking-tight text-bg-dark">
            Search results
          </h1>
          <span className="about-title-bar" aria-hidden="true" />
        </div>

        <div className="news-search-page__layout">
          <aside className="news-search-page__sidebar">
            <form onSubmit={handleSubmit} className="news-search-page__form">
              <label className="news-search-field news-search-field--page">
                <span>Keywords</span>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search headlines, categories…"
                />
              </label>

              <label className="news-search-field news-search-field--page">
                <span>Category</span>
                <select value={category} onChange={(event) => setCategory(event.target.value)}>
                  <option value="">All categories</option>
                  {facets.categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="news-search-field news-search-field--page">
                <span>Sort by</span>
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value as NewsSearchSort)}
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <div className="news-search-page__dates">
                <label className="news-search-field news-search-field--page">
                  <span>From</span>
                  <input
                    type="date"
                    value={dateFrom}
                    onChange={(event) => setDateFrom(event.target.value)}
                  />
                </label>
                <label className="news-search-field news-search-field--page">
                  <span>To</span>
                  <input
                    type="date"
                    value={dateTo}
                    onChange={(event) => setDateTo(event.target.value)}
                  />
                </label>
              </div>

              <div className="news-search-sector-rail news-search-sector-rail--page" role="group" aria-label="Filter by sector">
                <button
                  type="button"
                  className={`news-search-sector-pill${sector === "all" ? " is-active" : ""}`}
                  onClick={() => setSector("all")}
                >
                  All
                </button>
                {facets.sectors.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`news-search-sector-pill${sector === item.id ? " is-active" : ""}`}
                    onClick={() => setSector(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <button type="submit" className="news-search-page__submit">
                Apply filters
              </button>
            </form>
          </aside>

          <div className="news-search-page__main">
            <div className="news-search-page__summary">
              {loading ? (
                <p>Searching…</p>
              ) : (
                <p>
                  {total} {total === 1 ? "article" : "articles"}
                  {filters.q?.trim() ? ` matching “${filters.q.trim()}”` : " found"}
                </p>
              )}
              <Link href="/media/news" className="news-search-page__back">
                Back to news
              </Link>
            </div>

            {!loading && results.length === 0 ? (
              <div className="news-search-empty news-search-empty--page">
                <p>No articles match your filters.</p>
                <p className="news-search-empty__hint">
                  Broaden your keywords or reset filters to explore the full news archive.
                </p>
              </div>
            ) : (
              <div className="news-search-page__grid">
                {results.map((result, index) => (
                  <ScrollReveal key={result.slug} delay={index * 40}>
                    <article className="news-evidence-card group overflow-hidden rounded-card bg-white shadow-sm transition-shadow duration-200 hover:shadow-lg">
                      <div className="relative aspect-video overflow-hidden">
                        <Image
                          src={result.imageUrl}
                          alt=""
                          fill
                          className="object-cover transition-transform duration-400 group-hover:scale-[1.04]"
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        />
                        <span className="news-evidence-tag">{result.category}</span>
                      </div>
                      <div className="p-5">
                        {result.publishedAt ? (
                          <time className="text-[13px] text-text-muted" dateTime={result.publishedAt}>
                            {formatNewsDate(result.publishedAt)}
                          </time>
                        ) : null}
                        <h2 className="mt-2 line-clamp-2 text-[17px] font-semibold text-text-on-light">
                          <Link href={result.href} className="transition-colors hover:text-accent">
                            {result.title}
                          </Link>
                        </h2>
                        {result.excerpt ? (
                          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-text-muted">
                            {result.excerpt}
                          </p>
                        ) : null}
                        <div className="mt-3">
                          <ArrowLink href={result.href}>Read More</ArrowLink>
                        </div>
                      </div>
                    </article>
                  </ScrollReveal>
                ))}
              </div>
            )}

            {!loading && totalPages > 1 ? (
              <nav className="news-search-pagination" aria-label="Search results pages">
                <button
                  type="button"
                  className="news-search-pagination__btn"
                  disabled={currentPage <= 1}
                  onClick={() => applyFilters({ page: currentPage - 1 })}
                >
                  Previous
                </button>
                <span className="news-search-pagination__status">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  type="button"
                  className="news-search-pagination__btn"
                  disabled={currentPage >= totalPages}
                  onClick={() => applyFilters({ page: currentPage + 1 })}
                >
                  Next
                </button>
              </nav>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
