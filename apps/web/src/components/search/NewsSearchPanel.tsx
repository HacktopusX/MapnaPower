"use client";

import Image from "next/image";
import { useLocale } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { AnimatePresence, motion } from "motion/react";

import { formatNewsDate } from "@/lib/content/media/news";
import {
  buildNewsSearchUrl,
  type NewsSearchFacets,
  type NewsSearchFilters,
  type NewsSearchResult,
  type NewsSearchSort,
} from "@/lib/content/media/news-search";

type NewsSearchPanelProps = {
  isOpen: boolean;
  onClose: () => void;
};

const EMPTY_FACETS: NewsSearchFacets = {
  categories: [],
  sectors: [],
};

const SORT_OPTIONS: { value: NewsSearchSort; label: string }[] = [
  { value: "relevance", label: "Relevance" },
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
];

function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delayMs);
    return () => window.clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
}

export function NewsSearchPanel({ isOpen, onClose }: NewsSearchPanelProps) {
  const router = useRouter();
  const locale = useLocale();
  const dialogId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [sector, setSector] = useState<NewsSearchFilters["sector"]>("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sort, setSort] = useState<NewsSearchSort>("relevance");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [results, setResults] = useState<NewsSearchResult[]>([]);
  const [total, setTotal] = useState(0);
  const [facets, setFacets] = useState<NewsSearchFacets>(EMPTY_FACETS);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const debouncedQuery = useDebouncedValue(query, 220);

  const hasFilters =
    Boolean(category) ||
    sector !== "all" ||
    Boolean(dateFrom) ||
    Boolean(dateTo) ||
    sort !== "relevance";

  const shouldSearch = Boolean(debouncedQuery.trim()) || hasFilters;

  const currentFilters: NewsSearchFilters = {
    q: debouncedQuery,
    category: category || undefined,
    sector,
    dateFrom: dateFrom || undefined,
    dateTo: dateTo || undefined,
    sort,
    limit: 8,
  };

  const resetState = useCallback(() => {
    setQuery("");
    setCategory("");
    setSector("all");
    setDateFrom("");
    setDateTo("");
    setSort("relevance");
    setShowAdvanced(false);
    setResults([]);
    setTotal(0);
    setFacets(EMPTY_FACETS);
    setActiveIndex(-1);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      resetState();
      return;
    }

    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => window.clearTimeout(timer);
  }, [isOpen, resetState]);

  useEffect(() => {
    if (!isOpen) return;

    const controller = new AbortController();

    async function loadFacets() {
      try {
        const res = await fetch(`/api/search/news?locale=${locale}&limit=1`, { signal: controller.signal });
        if (!res.ok) return;
        const json = (await res.json()) as { facets: NewsSearchFacets };
        setFacets(json.facets);
      } catch (error) {
        if ((error as Error).name !== "AbortError") {
          console.warn("[search] Facets fetch failed:", error);
        }
      }
    }

    void loadFacets();

    return () => controller.abort();
  }, [isOpen, locale]);

  useEffect(() => {
    if (!isOpen) return;

    if (!shouldSearch) {
      setResults([]);
      setTotal(0);
      setLoading(false);
      setActiveIndex(-1);
      return;
    }

    const controller = new AbortController();

    async function runSearch() {
      setLoading(true);

      const params = new URLSearchParams();
      if (debouncedQuery.trim()) params.set("q", debouncedQuery.trim());
      if (category) params.set("category", category);
      if (sector && sector !== "all") params.set("sector", sector);
      if (dateFrom) params.set("dateFrom", dateFrom);
      if (dateTo) params.set("dateTo", dateTo);
      if (sort) params.set("sort", sort);
      params.set("limit", "8");
      params.set("locale", locale);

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
        setActiveIndex(json.results.length > 0 ? 0 : -1);
      } catch (error) {
        if ((error as Error).name !== "AbortError") {
          console.warn("[search] Panel fetch failed:", error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void runSearch();

    return () => controller.abort();
  }, [category, dateFrom, dateTo, debouncedQuery, isOpen, locale, sector, shouldSearch, sort]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (results.length === 0) return;

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((index) => (index + 1) % results.length);
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((index) => (index <= 0 ? results.length - 1 : index - 1));
      }

      if (event.key === "Enter" && activeIndex >= 0) {
        event.preventDefault();
        const target = results[activeIndex];
        if (target) {
          onClose();
          router.push(target.href);
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, isOpen, onClose, results, router]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onClose();
    router.push(buildNewsSearchUrl({ ...currentFilters, limit: 12 }));
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="news-search-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${dialogId}-title`}
            className="news-search-panel"
            initial={{ opacity: 0, y: -12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="news-search-panel__header">
              <div>
                <p id={`${dialogId}-title`} className="news-search-panel__eyebrow">
                  Advanced search
                </p>
                <h2 className="news-search-panel__title">News &amp; articles</h2>
              </div>
              <button
                type="button"
                className="news-search-panel__close"
                onClick={onClose}
                aria-label="Close search"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="news-search-panel__form">
              <div className="news-search-input-wrap">
                <svg
                  className="news-search-input-icon"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search headlines, categories, locations…"
                  className="news-search-input"
                  autoComplete="off"
                  enterKeyHint="search"
                />
                <kbd className="news-search-kbd">Esc</kbd>
              </div>

              <div className="news-search-toolbar">
                <button
                  type="button"
                  className={`news-search-advanced-toggle${showAdvanced ? " is-open" : ""}`}
                  aria-expanded={showAdvanced}
                  onClick={() => setShowAdvanced((open) => !open)}
                >
                  Advanced filters
                  {hasFilters ? <span className="news-search-filter-dot" aria-hidden="true" /> : null}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                <label className="news-search-sort">
                  <span className="sr-only">Sort results</span>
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
              </div>

              <AnimatePresence initial={false}>
                {showAdvanced ? (
                  <motion.div
                    className="news-search-filters"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="news-search-filters__grid">
                      <label className="news-search-field">
                        <span>From</span>
                        <input
                          type="date"
                          value={dateFrom}
                          onChange={(event) => setDateFrom(event.target.value)}
                        />
                      </label>

                      <label className="news-search-field">
                        <span>To</span>
                        <input
                          type="date"
                          value={dateTo}
                          onChange={(event) => setDateTo(event.target.value)}
                        />
                      </label>

                      <label className="news-search-field">
                        <span>Category</span>
                        <select
                          value={category}
                          onChange={(event) => setCategory(event.target.value)}
                        >
                          <option value="">All categories</option>
                          {facets.categories.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <div className="news-search-sector-rail" role="group" aria-label="Filter by sector">
                      {facets.sectors.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          className={`news-search-sector-pill${sector === item.id ? " is-active" : ""}`}
                          onClick={() => setSector(sector === item.id ? "all" : item.id)}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <div className="news-search-results" aria-live="polite">
                {loading ? (
                  <p className="news-search-status">Searching…</p>
                ) : results.length > 0 ? (
                  <>
                    <p className="news-search-status">
                      {total} {total === 1 ? "result" : "results"}
                      {debouncedQuery.trim() ? ` for “${debouncedQuery.trim()}”` : ""}
                    </p>
                    <ul className="news-search-results__list">
                      {results.map((result, index) => (
                        <li key={result.slug}>
                          <Link
                            href={result.href}
                            className={`news-search-result${index === activeIndex ? " is-active" : ""}`}
                            onClick={onClose}
                            onMouseEnter={() => setActiveIndex(index)}
                          >
                            <div className="news-search-result__media">
                              <Image
                                src={result.imageUrl}
                                alt=""
                                fill
                                className="object-cover"
                                sizes="72px"
                              />
                            </div>
                            <div className="news-search-result__body">
                              <div className="news-search-result__meta">
                                <span>{result.category}</span>
                                {result.publishedAt ? (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <time dateTime={result.publishedAt}>
                                      {formatNewsDate(result.publishedAt)}
                                    </time>
                                  </>
                                ) : null}
                              </div>
                              <p className="news-search-result__title">{result.title}</p>
                              {result.excerpt ? (
                                <p className="news-search-result__excerpt">{result.excerpt}</p>
                              ) : null}
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : debouncedQuery.trim() || hasFilters ? (
                  <div className="news-search-empty">
                    <p>No articles match your search.</p>
                    <p className="news-search-empty__hint">
                      Try broader keywords, clear a filter, or browse all news.
                    </p>
                  </div>
                ) : (
                  <div className="news-search-empty">
                    <p>Start typing to search MAPNA news and articles.</p>
                    <p className="news-search-empty__hint">
                      Filter by sector, category, or publication date for precise results.
                    </p>
                  </div>
                )}
              </div>

              <div className="news-search-panel__footer">
                <p className="news-search-hints">
                  <kbd>↑</kbd>
                  <kbd>↓</kbd>
                  navigate
                  <span aria-hidden="true">·</span>
                  <kbd>Enter</kbd>
                  open
                  <span aria-hidden="true">·</span>
                  <kbd>⌘K</kbd>
                  toggle
                </p>
                <button type="submit" className="news-search-submit">
                  View all results
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
