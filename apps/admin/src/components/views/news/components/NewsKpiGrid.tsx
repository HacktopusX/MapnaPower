import { MapnaWidgetCard } from "@/components/dashboard/MapnaWidgetCard";
import type { NewsDashboardData } from "@/lib/getNewsDashboardData";

type KpiCardProps = {
  label: string;
  value: string;
  meta: string;
};

function KpiCard({ label, value, meta }: KpiCardProps) {
  return (
    <MapnaWidgetCard title={label} className="mapna-news__kpi">
      <p className="mapna-widget__stat-value">{value}</p>
      <p className="mapna-widget__stat-meta">{meta}</p>
    </MapnaWidgetCard>
  );
}

type NewsKpiGridProps = Pick<
  NewsDashboardData,
  "activeCount" | "maxSlots" | "slotsRemaining" | "publishedCount" | "articles"
>;

export function NewsKpiGrid({
  activeCount,
  maxSlots,
  slotsRemaining,
  publishedCount,
  articles,
}: NewsKpiGridProps) {
  return (
    <div className="mapna-news__grid">
      <KpiCard
        label="On homepage"
        value={`${activeCount} / ${maxSlots}`}
        meta="Live in the bottom-right dock"
      />
      <KpiCard
        label="Slots open"
        value={String(slotsRemaining)}
        meta={slotsRemaining === 0 ? "Turn one off to add another" : "Available to assign"}
      />
      <KpiCard
        label="Published"
        value={String(publishedCount)}
        meta={`${articles.length} total articles`}
      />
    </div>
  );
}
