import { Gutter } from "@payloadcms/ui";
import { formatAdminURL } from "payload/shared";
import type { ListViewServerProps } from "payload";

import { MapnaWidgetCard } from "@/components/dashboard/MapnaWidgetCard";
import { NewsArticleTable } from "@/components/views/NewsArticleTable";
import { getNewsDashboardData } from "@/lib/getNewsDashboardData";
import { canAccessNews } from "@/lib/newsAccess";

import "./news-dashboard.scss";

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

export default async function NewsDashboardView({
  payload,
  user,
}: ListViewServerProps) {
  const adminRoute = payload.config.routes.admin;
  const webUrl = process.env.NEXT_PUBLIC_WEB_URL ?? "http://localhost:3000";
  const createPath = formatAdminURL({ adminRoute, path: "/collections/news/create" });

  if (!user) {
    return (
      <Gutter>
        <p className="mapna-news__denied">You must be logged in to manage news.</p>
      </Gutter>
    );
  }

  if (!canAccessNews(user.roles)) {
    return (
      <Gutter>
        <p className="mapna-news__denied">Your role does not have access to news management.</p>
      </Gutter>
    );
  }

  const data = await getNewsDashboardData(payload);

  return (
    <Gutter>
      <div className="mapna-news">
        <header className="mapna-news__header">
          <div>
            <h1 className="mapna-news__title">News</h1>
            <p className="mapna-news__subtitle">
              Manage articles and the homepage dock — up to {data.maxSlots} stories at once
            </p>
          </div>

          <div className="mapna-news__actions">
            <a className="mapna-news__action-link mapna-news__action-link--primary" href={createPath}>
              Create article
            </a>
            <a
              className="mapna-news__action-link"
              href={webUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View homepage ↗
            </a>
          </div>
        </header>

        <div className="mapna-news__grid">
          <KpiCard
            label="On homepage"
            value={`${data.activeCount} / ${data.maxSlots}`}
            meta="Live in the bottom-right dock"
          />
          <KpiCard
            label="Slots open"
            value={String(data.slotsRemaining)}
            meta={data.slotsRemaining === 0 ? "Turn one off to add another" : "Available to assign"}
          />
          <KpiCard
            label="Published"
            value={String(data.publishedCount)}
            meta={`${data.articles.length} total articles`}
          />
        </div>

        {data.activeArticles.length > 0 ? (
          <MapnaWidgetCard title="Currently on homepage" className="mapna-news__panel">
            <ol className="mapna-news__active-list">
              {data.activeArticles.map((article, index) => (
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
        ) : (
          <p className="mapna-news__empty">
            No articles on the homepage dock. Toggle an article below to feature it.
          </p>
        )}

        <MapnaWidgetCard title="All articles" className="mapna-news__panel mapna-news__panel--wide">
          <p className="mapna-news__table-hint">
            Click the checkbox to add or remove an article from the homepage dock. Changes save
            immediately. Select a title to edit the full article.
          </p>
          <NewsArticleTable
            articles={data.articles}
            activeCount={data.activeCount}
            adminRoute={adminRoute}
            webUrl={webUrl}
          />
        </MapnaWidgetCard>
      </div>
    </Gutter>
  );
}
