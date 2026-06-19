import type { WidgetServerProps } from "payload";
import { formatAdminURL } from "payload/shared";

import { MapnaWidgetCard } from "@/components/dashboard/MapnaWidgetCard";
import {
  formatUmamiChange,
  formatUmamiNumber,
  getUmamiStats,
} from "@/lib/umami";

export default async function AnalyticsSnapshotWidget({ req }: WidgetServerProps) {
  const umamiStats = await getUmamiStats(7);
  const analyticsHref = formatAdminURL({
    adminRoute: req.payload.config.routes.admin,
    path: "/analytics",
  });

  return (
    <MapnaWidgetCard title="Page Views (7d)">
      <p className="mapna-widget__stat-value">
        {umamiStats ? formatUmamiNumber(umamiStats.pageviews) : "—"}
      </p>
      {umamiStats ? (
        <a className="mapna-widget__stat-link" href={analyticsHref}>
          {formatUmamiChange(umamiStats.pageviewsChangePct)} →
        </a>
      ) : (
        <p className="mapna-widget__stat-meta">Configure Umami in .env</p>
      )}
    </MapnaWidgetCard>
  );
}
