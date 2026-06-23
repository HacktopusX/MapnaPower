import { MapnaWidgetCard } from "@/components/dashboard/MapnaWidgetCard";
import type { PublicationsDashboardData } from "@/lib/getPublicationsDashboardData";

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

type PublicationsKpiGridProps = Pick<
  PublicationsDashboardData,
  "featuredCount" | "featuredPublication" | "publishedCount" | "publications"
>;

export function PublicationsKpiGrid({
  featuredCount,
  featuredPublication,
  publishedCount,
  publications,
}: PublicationsKpiGridProps) {
  return (
    <div className="mapna-news__grid">
      <KpiCard
        label="Featured"
        value={featuredCount ? "1 / 1" : "0 / 1"}
        meta={
          featuredPublication
            ? featuredPublication.title
            : "No featured publication on the listing page"
        }
      />
      <KpiCard
        label="Published"
        value={String(publishedCount)}
        meta={`${publications.length} total publications`}
      />
      <KpiCard
        label="Drafts"
        value={String(publications.length - publishedCount)}
        meta="Not visible on the public site"
      />
    </div>
  );
}
