import type { WidgetServerProps } from "payload";

import { MapnaWidgetCard } from "@/components/dashboard/MapnaWidgetCard";

type StatItemProps = {
  label: string;
  value: number;
};

function StatItem({ label, value }: StatItemProps) {
  return (
    <div>
      <p className="mapna-widget__stat-label">{label}</p>
      <p className="mapna-widget__stat-value">{value.toLocaleString()}</p>
    </div>
  );
}

export default async function ContentStatsWidget({ req }: WidgetServerProps) {
  const { payload } = req;

  const [publishedPages, draftPages, newsCount, publicationsCount, mediaCount] = await Promise.all([
    payload.count({
      collection: "pages",
      where: { status: { equals: "published" } },
    }),
    payload.count({
      collection: "pages",
      where: { status: { equals: "draft" } },
    }),
    payload.count({ collection: "news" }),
    payload.count({ collection: "publications" }),
    payload.count({ collection: "media" }),
  ]);

  return (
    <MapnaWidgetCard title="Content Overview">
      <div className="mapna-widget__stats-grid">
        <StatItem label="Published Pages" value={publishedPages.totalDocs} />
        <StatItem label="Draft Pages" value={draftPages.totalDocs} />
        <StatItem label="News Articles" value={newsCount.totalDocs} />
        <StatItem label="Publications" value={publicationsCount.totalDocs} />
        <StatItem label="Media Assets" value={mediaCount.totalDocs} />
      </div>
    </MapnaWidgetCard>
  );
}
