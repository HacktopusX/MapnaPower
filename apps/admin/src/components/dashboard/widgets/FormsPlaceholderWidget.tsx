import type { WidgetServerProps } from "payload";

import { MapnaWidgetCard } from "@/components/dashboard/MapnaWidgetCard";

export default async function FormsPlaceholderWidget(_props: WidgetServerProps) {
  return (
    <MapnaWidgetCard title="Pending Forms">
      <p className="mapna-widget__stat-value">—</p>
      <p className="mapna-widget__stat-meta">Coming soon</p>
    </MapnaWidgetCard>
  );
}
