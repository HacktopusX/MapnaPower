import { Gutter } from "@payloadcms/ui";
import { formatAdminURL } from "payload/shared";
import type { ListViewServerProps } from "payload";

import { MapnaWidgetCard } from "@/components/dashboard/MapnaWidgetCard";
import { NewsActiveList } from "@/components/views/news/components/NewsActiveList";
import { NewsArticleTable } from "@/components/views/news/components/NewsArticleTable";
import { NewsKpiGrid } from "@/components/views/news/components/NewsKpiGrid";
import { getNewsDashboardData } from "@/lib/getNewsDashboardData";
import { canAccessNews } from "@/lib/newsAccess";

import "./news-dashboard.scss";

export default async function NewsDashboardView({ payload, user }: ListViewServerProps) {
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

        <NewsKpiGrid
          activeCount={data.activeCount}
          maxSlots={data.maxSlots}
          slotsRemaining={data.slotsRemaining}
          publishedCount={data.publishedCount}
          articles={data.articles}
        />

        <NewsActiveList articles={data.activeArticles} />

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
