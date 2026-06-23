type UmamiStatsResponse = {
  pageviews: number;
  visitors: number;
  visits: number;
  bounces: number;
  totaltime: number;
  comparison?: {
    pageviews: number;
    visitors: number;
    visits: number;
    bounces: number;
    totaltime: number;
  };
};

type UmamiPageviewsResponse = {
  pageviews?: { x: string; y: number }[];
  sessions?: { x: string; y: number }[];
};

type UmamiMetricItem = {
  x: string;
  y: number;
};

export type UmamiDashboardStats = {
  pageviews: number;
  visitors: number;
  pageviewsChangePct: number | null;
  visitorsChangePct: number | null;
};

export type UmamiFullStats = UmamiDashboardStats & {
  visits: number;
  bounces: number;
  totaltime: number;
  avgTimeOnSiteSec: number;
  bounceRatePct: number | null;
  visitsChangePct: number | null;
};

export type UmamiDailyPoint = {
  date: string;
  pageviews: number;
  visitors: number;
};

export type UmamiMetricRow = {
  label: string;
  value: number;
};

export type AnalyticsDashboardData = {
  stats: UmamiFullStats;
  daily: UmamiDailyPoint[];
  topPages: UmamiMetricRow[];
  topReferrers: UmamiMetricRow[];
};

function pctChange(current: number, previous: number): number | null {
  if (previous === 0) return current > 0 ? 100 : null;
  return Math.round(((current - previous) / previous) * 100);
}

function formatCompact(value: number | undefined | null): string {
  const n = value ?? 0;
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return n.toLocaleString();
}

export function formatUmamiChange(pct: number | null): string {
  if (pct === null) return "No prior period data";
  const sign = pct >= 0 ? "+" : "";
  return `${sign}${pct}% vs prior period`;
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${Math.round(seconds)}s`;
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.round(seconds % 60);
  if (minutes < 60) return remainder > 0 ? `${minutes}m ${remainder}s` : `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
}

export { formatCompact as formatUmamiNumber };

function getUmamiConfig() {
  return {
    apiUrl: process.env.UMAMI_API_URL,
    websiteId: process.env.UMAMI_WEBSITE_ID,
    username: process.env.UMAMI_USERNAME,
    password: process.env.UMAMI_PASSWORD,
  };
}

async function getAuthToken(): Promise<string | null> {
  const { apiUrl, username, password } = getUmamiConfig();

  if (!apiUrl || !username || !password) return null;

  try {
    const res = await fetch(`${apiUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
      cache: "no-store",
    });

    if (!res.ok) return null;

    const data = (await res.json()) as { token?: string };
    return data.token ?? null;
  } catch {
    return null;
  }
}

function getDateRange(days: number) {
  const endAt = Date.now();
  const startAt = endAt - days * 24 * 60 * 60 * 1000;
  return { startAt, endAt };
}

async function umamiGet<T>(path: string, params: Record<string, string>): Promise<T | null> {
  const { apiUrl, websiteId } = getUmamiConfig();

  if (!apiUrl || !websiteId) return null;

  const token = await getAuthToken();
  if (!token) return null;

  const search = new URLSearchParams(params);

  try {
    const res = await fetch(`${apiUrl}/api/websites/${websiteId}${path}?${search.toString()}`, {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

function mapFullStats(data: UmamiStatsResponse): UmamiFullStats {
  const visits = data.visits ?? 0;
  const bounces = data.bounces ?? 0;
  const totaltime = data.totaltime ?? 0;

  return {
    pageviews: data.pageviews ?? 0,
    visitors: data.visitors ?? 0,
    visits,
    bounces,
    totaltime,
    avgTimeOnSiteSec: visits > 0 ? Math.round(totaltime / visits) : 0,
    bounceRatePct: visits > 0 ? Math.round((bounces / visits) * 100) : null,
    pageviewsChangePct: pctChange(data.pageviews ?? 0, data.comparison?.pageviews ?? 0),
    visitorsChangePct: pctChange(data.visitors ?? 0, data.comparison?.visitors ?? 0),
    visitsChangePct: pctChange(visits, data.comparison?.visits ?? 0),
  };
}

async function getUmamiFullStats(days: number): Promise<UmamiFullStats | null> {
  const { startAt, endAt } = getDateRange(days);
  const data = await umamiGet<UmamiStatsResponse>("/stats", {
    startAt: String(startAt),
    endAt: String(endAt),
  });

  return data ? mapFullStats(data) : null;
}

async function getUmamiDailySeries(days: number): Promise<UmamiDailyPoint[]> {
  const { startAt, endAt } = getDateRange(days);
  const data = await umamiGet<UmamiPageviewsResponse>("/pageviews", {
    startAt: String(startAt),
    endAt: String(endAt),
    unit: "day",
  });

  if (!data?.pageviews?.length) return [];

  const visitorsByDate = new Map(
    (data.sessions ?? []).map((point) => [point.x, point.y]),
  );

  return data.pageviews.map((point) => ({
    date: point.x,
    pageviews: point.y,
    visitors: visitorsByDate.get(point.x) ?? 0,
  }));
}

async function getUmamiMetrics(
  days: number,
  type: "url" | "referrer",
  limit = 10,
): Promise<UmamiMetricRow[]> {
  const { startAt, endAt } = getDateRange(days);
  const data = await umamiGet<UmamiMetricItem[]>("/metrics", {
    startAt: String(startAt),
    endAt: String(endAt),
    type,
    limit: String(limit),
  });

  if (!data?.length) return [];

  return [...data]
    .sort((a, b) => b.y - a.y)
    .slice(0, limit)
    .map((item) => ({
      label: item.x || "(not set)",
      value: item.y,
    }));
}

export async function getUmamiStats(days = 7): Promise<UmamiDashboardStats | null> {
  const stats = await getUmamiFullStats(days);
  if (!stats) return null;

  return {
    pageviews: stats.pageviews,
    visitors: stats.visitors,
    pageviewsChangePct: stats.pageviewsChangePct,
    visitorsChangePct: stats.visitorsChangePct,
  };
}

export async function getAnalyticsDashboardData(
  days = 7,
): Promise<AnalyticsDashboardData | null> {
  const [stats, daily, topPages, topReferrers] = await Promise.all([
    getUmamiFullStats(days),
    getUmamiDailySeries(days),
    getUmamiMetrics(days, "url"),
    getUmamiMetrics(days, "referrer"),
  ]);

  if (!stats) return null;

  return { stats, daily, topPages, topReferrers };
}

export function getUmamiDashboardUrl(): string | null {
  return process.env.UMAMI_DASHBOARD_URL ?? process.env.UMAMI_API_URL ?? null;
}

export function isUmamiConfigured(): boolean {
  const { apiUrl, websiteId, username, password } = getUmamiConfig();
  return Boolean(apiUrl && websiteId && username && password);
}

/** Pageview counts per path from Umami metrics (batch-friendly). */
export async function getPathVisitsMap(
  paths: string[],
  hours = 24,
  hoursAgoEnd = 0,
): Promise<Map<string, number>> {
  const uniquePaths = [...new Set(paths.filter(Boolean))];
  const map = new Map<string, number>();

  for (const path of uniquePaths) {
    map.set(path, 0);
  }

  if (!isUmamiConfigured() || uniquePaths.length === 0) {
    return map;
  }

  const wanted = new Set(uniquePaths);
  const endAt = Date.now() - hoursAgoEnd * 60 * 60 * 1000;
  const startAt = endAt - hours * 60 * 60 * 1000;
  const data = await umamiGet<UmamiMetricItem[]>("/metrics", {
    startAt: String(startAt),
    endAt: String(endAt),
    type: "path",
    limit: String(Math.max(uniquePaths.length, 100)),
  });

  for (const item of data ?? []) {
    if (wanted.has(item.x)) {
      map.set(item.x, item.y);
    }
  }

  return map;
}

export async function getPathVisits(
  path: string,
  hours = 24,
  hoursAgoEnd = 0,
): Promise<number | null> {
  if (!isUmamiConfigured()) return null;

  const map = await getPathVisitsMap([path], hours, hoursAgoEnd);
  return map.get(path) ?? 0;
}
