import type { Payload } from "payload";

import { MAX_BREAKING_NEWS_ON_TOAST } from "./breakingNewsLimit";
import { getNewsArticlesVisitsStats, type VisitsTrend } from "./newsAnalytics";
import { resolveLocalizedString, type LocalizedValue } from "./resolveLocalizedString";

export type NewsArticleRow = {
  id: string;
  title: string;
  slug: string;
  category: string;
  status: string;
  publishedAt: string | null;
  breakingNewsOnToast: boolean;
  toastTag: string | null;
  visitsPast24Hours: number | null;
  visitsPrevious24Hours: number | null;
  visitsTrend: VisitsTrend | null;
};

export type NewsDashboardData = {
  articles: NewsArticleRow[];
  activeArticles: NewsArticleRow[];
  activeCount: number;
  slotsRemaining: number;
  publishedCount: number;
  maxSlots: number;
};

function mapArticle(doc: {
  id: string | number;
  title: LocalizedValue;
  slug: LocalizedValue;
  category: string;
  status?: string | null;
  publishedAt?: string | null;
  breakingNewsOnToast?: boolean | null;
  toastTag?: string | null;
}): Omit<NewsArticleRow, "visitsPast24Hours" | "visitsPrevious24Hours" | "visitsTrend"> {
  return {
    id: String(doc.id),
    title: resolveLocalizedString(doc.title),
    slug: resolveLocalizedString(doc.slug),
    category: doc.category,
    status: doc.status ?? "draft",
    publishedAt: doc.publishedAt ?? null,
    breakingNewsOnToast: Boolean(doc.breakingNewsOnToast),
    toastTag: doc.toastTag ?? null,
  };
}

export async function getNewsDashboardData(payload: Payload): Promise<NewsDashboardData> {
  const [all, active] = await Promise.all([
    payload.find({
      collection: "news",
      sort: "-publishedAt",
      limit: 200,
      overrideAccess: true,
    }),
    payload.find({
      collection: "news",
      where: { breakingNewsOnToast: { equals: true } },
      sort: "-publishedAt",
      limit: MAX_BREAKING_NEWS_ON_TOAST,
      overrideAccess: true,
    }),
  ]);

  const articles = all.docs.map(mapArticle);
  const visitsBySlug = await getNewsArticlesVisitsStats(articles.map((article) => article.slug));

  const withVisits = (
    rows: Omit<NewsArticleRow, "visitsPast24Hours" | "visitsPrevious24Hours" | "visitsTrend">[],
  ): NewsArticleRow[] =>
    rows.map((article) => {
      const stats = visitsBySlug[article.slug];

      return {
        ...article,
        visitsPast24Hours: stats?.visitsPast24Hours ?? null,
        visitsPrevious24Hours: stats?.visitsPrevious24Hours ?? null,
        visitsTrend: stats?.trend ?? null,
      };
    });

  const activeRows = withVisits(active.docs.map(mapArticle));

  return {
    articles: withVisits(articles),
    activeArticles: activeRows,
    activeCount: activeRows.length,
    slotsRemaining: Math.max(0, MAX_BREAKING_NEWS_ON_TOAST - activeRows.length),
    publishedCount: articles.filter((a) => a.status === "published").length,
    maxSlots: MAX_BREAKING_NEWS_ON_TOAST,
  };
}
