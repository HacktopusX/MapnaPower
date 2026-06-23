import { MapnaWidgetCard } from "@/components/dashboard/MapnaWidgetCard";
import type { NewsArticleRow } from "@/lib/getNewsDashboardData";

type NewsActiveListProps = {
  articles: NewsArticleRow[];
};

export function NewsActiveList({ articles }: NewsActiveListProps) {
  if (articles.length === 0) {
    return (
      <p className="mapna-news__empty">
        No articles on the homepage dock. Toggle an article below to feature it.
      </p>
    );
  }

  return (
    <MapnaWidgetCard title="Currently on homepage" className="mapna-news__panel">
      <ol className="mapna-news__active-list">
        {articles.map((article, index) => (
          <li key={article.id} className="mapna-news__active-item">
            <span className="mapna-news__active-rank">{index + 1}</span>
            <div>
              <p className="mapna-news__active-title">{article.title}</p>
              <p className="mapna-news__active-meta">
                {article.toastTag?.trim() || "Breaking News"}
                {article.status !== "published" ? " · draft — not visible publicly" : ""}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </MapnaWidgetCard>
  );
}
