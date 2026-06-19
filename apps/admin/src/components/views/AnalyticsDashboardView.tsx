import { DefaultTemplate } from "@payloadcms/next/templates";
import { Gutter } from "@payloadcms/ui";
import { formatAdminURL } from "payload/shared";
import type { AdminViewServerProps } from "payload";

import { MapnaWidgetCard } from "@/components/dashboard/MapnaWidgetCard";
import {
  EngagementChart,
  ReferrerShareChart,
  TopMetricsBarChart,
  TrafficTrendChart,
} from "@/components/views/AnalyticsCharts";
import { AnalyticsPeriodTabs, type PeriodDays } from "@/components/views/AnalyticsPeriodTabs";
import { canAccessAnalytics } from "@/lib/analyticsAccess";
import {
  formatDuration,
  formatUmamiChange,
  formatUmamiNumber,
  getAnalyticsDashboardData,
  getUmamiDashboardUrl,
  isUmamiConfigured,
  type UmamiFullStats,
} from "@/lib/umami";

function parsePeriodDays(value: unknown): PeriodDays {
  const n = Number(value);
  if (n === 30 || n === 90) return n;
  return 7;
}

type KpiCardProps = {
  label: string;
  value: string;
  meta: string;
};

function KpiCard({ label, value, meta }: KpiCardProps) {
  return (
    <MapnaWidgetCard title={label} className="mapna-analytics__kpi">
      <p className="mapna-widget__stat-value">{value}</p>
      <p className="mapna-widget__stat-meta">{meta}</p>
    </MapnaWidgetCard>
  );
}

function KpiGrid({ stats }: { stats: UmamiFullStats }) {
  return (
    <div className="mapna-analytics__grid">
      <KpiCard
        label="Page Views"
        value={formatUmamiNumber(stats.pageviews)}
        meta={formatUmamiChange(stats.pageviewsChangePct)}
      />
      <KpiCard
        label="Unique Visitors"
        value={formatUmamiNumber(stats.visitors)}
        meta={formatUmamiChange(stats.visitorsChangePct)}
      />
      <KpiCard
        label="Visits"
        value={formatUmamiNumber(stats.visits)}
        meta={formatUmamiChange(stats.visitsChangePct)}
      />
      <KpiCard
        label="Bounce Rate"
        value={stats.bounceRatePct !== null ? `${stats.bounceRatePct}%` : "—"}
        meta="Sessions with single page view"
      />
      <KpiCard
        label="Avg. Time on Site"
        value={formatDuration(stats.avgTimeOnSiteSec)}
        meta="Per visit"
      />
      <KpiCard
        label="Total Time"
        value={formatDuration(stats.totaltime)}
        meta="All sessions combined"
      />
    </div>
  );
}

export default async function AnalyticsDashboardView({
  initPageResult,
  params,
  searchParams,
}: AdminViewServerProps) {
  const {
    req: { user, payload },
    permissions,
    locale,
    visibleEntities,
  } = initPageResult;

  const adminRoute = payload.config.routes.admin;
  const days = parsePeriodDays(searchParams?.days);
  const umamiUrl = getUmamiDashboardUrl();
  const analyticsBasePath = formatAdminURL({ adminRoute, path: "/analytics" });

  if (!user) {
    return (
      <DefaultTemplate
        i18n={initPageResult.req.i18n}
        locale={locale}
        params={params}
        payload={payload}
        permissions={permissions}
        searchParams={searchParams}
        user={undefined}
        visibleEntities={visibleEntities}
      >
        <Gutter>
          <p className="mapna-analytics__denied">You must be logged in to view analytics.</p>
        </Gutter>
      </DefaultTemplate>
    );
  }

  if (!canAccessAnalytics(user.roles)) {
    return (
      <DefaultTemplate
        i18n={initPageResult.req.i18n}
        locale={locale}
        params={params}
        payload={payload}
        permissions={permissions}
        searchParams={searchParams}
        user={user}
        visibleEntities={visibleEntities}
      >
        <Gutter>
          <p className="mapna-analytics__denied">
            Your role does not have access to analytics. Contact an administrator if you need
            access.
          </p>
        </Gutter>
      </DefaultTemplate>
    );
  }

  const data = isUmamiConfigured() ? await getAnalyticsDashboardData(days) : null;

  return (
    <DefaultTemplate
      i18n={initPageResult.req.i18n}
      locale={locale}
      params={params}
      payload={payload}
      permissions={permissions}
      searchParams={searchParams}
      user={user}
      visibleEntities={visibleEntities}
    >
      <Gutter>
        <div className="mapna-analytics">
          <header className="mapna-analytics__header">
            <div>
              <h1 className="mapna-analytics__title">Analytics</h1>
              <p className="mapna-analytics__subtitle">
                Public site traffic for the last {days} days
              </p>
            </div>

            <div className="mapna-analytics__actions">
              <AnalyticsPeriodTabs activeDays={days} basePath={analyticsBasePath} />
              {umamiUrl ? (
                <a
                  className="mapna-analytics__external-link"
                  href={umamiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Umami ↗
                </a>
              ) : null}
            </div>
          </header>

          {!isUmamiConfigured() ? (
            <p className="mapna-analytics__empty">
              Configure <code>UMAMI_API_URL</code>, <code>UMAMI_WEBSITE_ID</code>,{" "}
              <code>UMAMI_USERNAME</code>, and <code>UMAMI_PASSWORD</code> in your{" "}
              <code>.env</code> to load analytics data.
            </p>
          ) : !data ? (
            <p className="mapna-analytics__empty">
              Unable to load analytics from Umami. Check that the service is running and credentials
              are correct.
            </p>
          ) : (
            <>
              <KpiGrid stats={data.stats} />

              <MapnaWidgetCard title="Traffic Trend" className="mapna-analytics__panel mapna-analytics__panel--wide">
                <TrafficTrendChart data={data.daily} />
              </MapnaWidgetCard>

              <div className="mapna-analytics__panels mapna-analytics__panels--charts">
                <MapnaWidgetCard title="Top Pages" className="mapna-analytics__panel">
                  <TopMetricsBarChart
                    data={data.topPages}
                    emptyLabel="No page data for this period."
                  />
                </MapnaWidgetCard>

                <MapnaWidgetCard title="Top Referrers" className="mapna-analytics__panel">
                  <TopMetricsBarChart
                    data={data.topReferrers}
                    emptyLabel="No referrer data for this period."
                    color="#0a1628"
                  />
                </MapnaWidgetCard>

                <MapnaWidgetCard title="Visit Engagement" className="mapna-analytics__panel">
                  <EngagementChart stats={data.stats} />
                </MapnaWidgetCard>
              </div>

              <MapnaWidgetCard title="Referrer Share" className="mapna-analytics__panel mapna-analytics__panel--wide">
                <ReferrerShareChart data={data.topReferrers} />
              </MapnaWidgetCard>
            </>
          )}
        </div>
      </Gutter>
    </DefaultTemplate>
  );
}
