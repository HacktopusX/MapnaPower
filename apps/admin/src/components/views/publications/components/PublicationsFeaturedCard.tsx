import { MapnaWidgetCard } from "@/components/dashboard/MapnaWidgetCard";
import type { PublicationRow } from "@/lib/getPublicationsDashboardData";

type PublicationsFeaturedCardProps = {
  publication: PublicationRow | null;
};

export function PublicationsFeaturedCard({ publication }: PublicationsFeaturedCardProps) {
  if (!publication) {
    return (
      <p className="mapna-news__empty">
        No featured publication. Toggle one below to highlight it on the listing page.
      </p>
    );
  }

  return (
    <MapnaWidgetCard title="Featured on listing page" className="mapna-news__panel">
      <div className="mapna-news__active-item">
        <span className="mapna-news__active-rank">★</span>
        <div>
          <p className="mapna-news__active-title">{publication.title}</p>
          <p className="mapna-news__active-meta">
            {publication.categoryLabel}
            {publication.authorName ? ` · ${publication.authorName}` : ""}
            {publication.status !== "published" ? " · draft — not visible publicly" : ""}
          </p>
        </div>
      </div>
    </MapnaWidgetCard>
  );
}
