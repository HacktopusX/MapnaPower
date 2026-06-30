import { NextResponse } from "next/server";

import type { NewsSearchFilters, NewsSearchSort } from "@/lib/content/media/news-search";
import { searchNews } from "@/lib/content/media/news-search.server";
import type { NewsSector } from "@/lib/content/media/news";
import { DEFAULT_LOCALE, isLocale } from "@mapna/config/i18n";

function parseSector(value: string | null): NewsSector | "all" | undefined {
  if (!value || value === "all") return value === "all" ? "all" : undefined;
  if (["power", "oil-gas", "rail", "rd", "corporate"].includes(value)) {
    return value as NewsSector;
  }
  return undefined;
}

function parseSort(value: string | null): NewsSearchSort | undefined {
  if (value === "relevance" || value === "newest" || value === "oldest") {
    return value;
  }
  return undefined;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const rawLocale = searchParams.get("locale") ?? DEFAULT_LOCALE;
  const locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;

  const filters: NewsSearchFilters = {
    q: searchParams.get("q") ?? undefined,
    category: searchParams.get("category") ?? undefined,
    sector: parseSector(searchParams.get("sector")),
    dateFrom: searchParams.get("dateFrom") ?? undefined,
    dateTo: searchParams.get("dateTo") ?? undefined,
    sort: parseSort(searchParams.get("sort")),
    page: Number(searchParams.get("page")) || 1,
    limit: Number(searchParams.get("limit")) || 12,
  };

  try {
    const data = await searchNews(filters, locale);
    return NextResponse.json(data);
  } catch (error) {
    console.error("[search] News search failed:", error);
    return NextResponse.json({ message: "Search unavailable" }, { status: 500 });
  }
}
