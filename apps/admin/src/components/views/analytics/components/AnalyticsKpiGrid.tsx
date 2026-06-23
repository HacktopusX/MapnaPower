import { MapnaWidgetCard } from "@/components/dashboard/MapnaWidgetCard";
import {
  formatDuration,
  formatUmamiChange,
  formatUmamiNumber,
  type UmamiFullStats,
} from "@/lib/umami";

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

export function AnalyticsKpiGrid({ stats }: { stats: UmamiFullStats }) {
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
