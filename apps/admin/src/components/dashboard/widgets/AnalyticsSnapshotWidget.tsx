import type { WidgetServerProps } from "payload";

import { MapnaWidgetCard } from "@/components/dashboard/MapnaWidgetCard";
import {
  formatUmamiChange,
  formatUmamiNumber,
  getUmamiDashboardUrl,
  getUmamiStats,
} from "@/lib/umami";

export default async function AnalyticsSnapshotWidget(_props: WidgetServerProps) {
  const umamiStats = await getUmamiStats(7);
  const dashboardUrl = getUmamiDashboardUrl();

  return (
    <MapnaWidgetCard title="Page Views (7d)">
      <p className="mapna-widget__stat-value">
        {umamiStats ? formatUmamiNumber(umamiStats.pageviews) : "—"}
      </p>
      {dashboardUrl && umamiStats ? (
        <a
          className="mapna-widget__stat-link"
          href={dashboardUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {formatUmamiChange(umamiStats.pageviewsChangePct)} ↗
        </a>
      ) : (
        <p className="mapna-widget__stat-meta">
          {umamiStats
            ? formatUmamiChange(umamiStats.pageviewsChangePct)
            : "Configure Umami in .env"}
        </p>
      )}
    </MapnaWidgetCard>
  );
}
