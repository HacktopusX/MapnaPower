import { Gutter } from "@payloadcms/ui";
import { formatAdminURL } from "payload/shared";
import type { ListViewServerProps } from "payload";

import { MapnaWidgetCard } from "@/components/dashboard/MapnaWidgetCard";
import { PublicationsFeaturedCard } from "@/components/views/publications/components/PublicationsFeaturedCard";
import { PublicationsKpiGrid } from "@/components/views/publications/components/PublicationsKpiGrid";
import { PublicationsTable } from "@/components/views/publications/components/PublicationsTable";
import { getPublicationsDashboardData } from "@/lib/getPublicationsDashboardData";
import { canAccessPublications } from "@/lib/publicationsAccess";

import "../news/news-dashboard.scss";

export default async function PublicationsDashboardView({ payload, user }: ListViewServerProps) {
  const adminRoute = payload.config.routes.admin;
  const webUrl = process.env.NEXT_PUBLIC_WEB_URL ?? "http://localhost:3000";
  const createPath = formatAdminURL({
    adminRoute,
    path: "/collections/publications/create",
  });

  if (!user) {
    return (
      <Gutter>
        <p className="mapna-news__denied">You must be logged in to manage publications.</p>
      </Gutter>
    );
  }

  if (!canAccessPublications(user.roles)) {
    return (
      <Gutter>
        <p className="mapna-news__denied">
          Your role does not have access to publications management.
        </p>
      </Gutter>
    );
  }

  const data = await getPublicationsDashboardData(payload);

  return (
    <Gutter>
      <div className="mapna-news">
        <header className="mapna-news__header">
          <div>
            <h1 className="mapna-news__title">Publications</h1>
            <p className="mapna-news__subtitle">
              Manage technical papers and resources — one featured publication on the listing page
            </p>
          </div>

          <div className="mapna-news__actions">
            <a className="mapna-news__action-link mapna-news__action-link--primary" href={createPath}>
              Create publication
            </a>
            <a
              className="mapna-news__action-link"
              href={`${webUrl.replace(/\/$/, "")}/media/publications`}
              target="_blank"
              rel="noopener noreferrer"
            >
              View listing page ↗
            </a>
          </div>
        </header>

        <PublicationsKpiGrid
          featuredCount={data.featuredCount}
          featuredPublication={data.featuredPublication}
          publishedCount={data.publishedCount}
          publications={data.publications}
        />

        <PublicationsFeaturedCard publication={data.featuredPublication} />

        <MapnaWidgetCard title="All publications" className="mapna-news__panel mapna-news__panel--wide">
          <p className="mapna-news__table-hint">
            Click the checkbox to feature a publication on the listing page. Only one can be
            featured at a time. Select a title to edit the full publication.
          </p>
          <PublicationsTable
            publications={data.publications}
            adminRoute={adminRoute}
            webUrl={webUrl}
          />
        </MapnaWidgetCard>
      </div>
    </Gutter>
  );
}
