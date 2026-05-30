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

export type UmamiDashboardStats = {
  pageviews: number;
  visitors: number;
  pageviewsChangePct: number | null;
  visitorsChangePct: number | null;
};

let cachedToken: { token: string; expiresAt: number } | null = null;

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

export { formatCompact as formatUmamiNumber };

async function getAuthToken(): Promise<string | null> {
  const apiUrl = process.env.UMAMI_API_URL;
  const username = process.env.UMAMI_USERNAME;
  const password = process.env.UMAMI_PASSWORD;

  if (!apiUrl || !username || !password) return null;

  if (cachedToken && cachedToken.expiresAt > Date.now()) {
    return cachedToken.token;
  }

  try {
    const res = await fetch(`${apiUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
      cache: "no-store",
    });

    if (!res.ok) return null;

    const data = (await res.json()) as { token?: string };
    if (!data.token) return null;

    cachedToken = {
      token: data.token,
      expiresAt: Date.now() + 23 * 60 * 60 * 1000,
    };

    return data.token;
  } catch {
    return null;
  }
}

export async function getUmamiStats(days = 7): Promise<UmamiDashboardStats | null> {
  const apiUrl = process.env.UMAMI_API_URL;
  const websiteId = process.env.UMAMI_WEBSITE_ID;

  if (!apiUrl || !websiteId) return null;

  const token = await getAuthToken();
  if (!token) return null;

  const endAt = Date.now();
  const startAt = endAt - days * 24 * 60 * 60 * 1000;

  try {
    const params = new URLSearchParams({
      startAt: String(startAt),
      endAt: String(endAt),
    });

    const res = await fetch(
      `${apiUrl}/api/websites/${websiteId}/stats?${params.toString()}`,
      {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      },
    );

    if (!res.ok) return null;

    const data = (await res.json()) as UmamiStatsResponse;

    return {
      pageviews: data.pageviews ?? 0,
      visitors: data.visitors ?? 0,
      pageviewsChangePct: pctChange(
        data.pageviews ?? 0,
        data.comparison?.pageviews ?? 0,
      ),
      visitorsChangePct: pctChange(
        data.visitors ?? 0,
        data.comparison?.visitors ?? 0,
      ),
    };
  } catch {
    return null;
  }
}

export function getUmamiDashboardUrl(): string | null {
  return process.env.UMAMI_DASHBOARD_URL ?? process.env.UMAMI_API_URL ?? null;
}
