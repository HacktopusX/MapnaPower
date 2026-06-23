import { newsArticlePath } from "./newsPath";
import { getPathVisitsMap, isUmamiConfigured } from "./umami";

export type VisitsTrend = "up" | "down" | "flat";

export type NewsArticleVisitsStats = {
  visitsPast24Hours: number | null;
  visitsPrevious24Hours: number | null;
  trend: VisitsTrend | null;
};

function resolveTrend(current: number, previous: number): VisitsTrend {
  if (current > previous) return "up";
  if (current < previous) return "down";
  return "flat";
}

function emptyStats(slugs: string[]): Record<string, NewsArticleVisitsStats> {
  return Object.fromEntries(
    slugs.map((slug) => [
      slug,
      {
        visitsPast24Hours: null,
        visitsPrevious24Hours: null,
        trend: null,
      },
    ]),
  );
}

export async function getNewsArticleVisitsStats(slug: string): Promise<NewsArticleVisitsStats> {
  const trimmed = slug.trim();
  const stats = await getNewsArticlesVisitsStats([trimmed]);
  return stats[trimmed] ?? emptyStats([trimmed])[trimmed];
}

export async function getNewsArticlesVisitsStats(
  slugs: string[],
): Promise<Record<string, NewsArticleVisitsStats>> {
  const uniqueSlugs = [...new Set(slugs.map((slug) => slug.trim()).filter(Boolean))];

  if (!isUmamiConfigured() || uniqueSlugs.length === 0) {
    return emptyStats(uniqueSlugs);
  }

  const pathBySlug = new Map(uniqueSlugs.map((slug) => [slug, newsArticlePath(slug)]));
  const paths = [...pathBySlug.values()];

  const [currentByPath, previousByPath] = await Promise.all([
    getPathVisitsMap(paths, 24, 0),
    getPathVisitsMap(paths, 24, 24),
  ]);

  const result: Record<string, NewsArticleVisitsStats> = {};

  for (const slug of uniqueSlugs) {
    const path = pathBySlug.get(slug)!;
    const visitsPast24Hours = currentByPath.get(path) ?? 0;
    const visitsPrevious24Hours = previousByPath.get(path) ?? 0;

    result[slug] = {
      visitsPast24Hours,
      visitsPrevious24Hours,
      trend: resolveTrend(visitsPast24Hours, visitsPrevious24Hours),
    };
  }

  return result;
}

/** @deprecated Use getNewsArticleVisitsStats instead. */
export async function getNewsArticleVisitsPast24h(slug: string): Promise<number | null> {
  const stats = await getNewsArticleVisitsStats(slug);
  return stats.visitsPast24Hours;
}

/** @deprecated Use getNewsArticlesVisitsStats instead. */
export async function getNewsArticlesVisitsPast24h(
  slugs: string[],
): Promise<Record<string, number | null>> {
  const stats = await getNewsArticlesVisitsStats(slugs);
  return Object.fromEntries(
    Object.entries(stats).map(([slug, value]) => [slug, value.visitsPast24Hours]),
  );
}
