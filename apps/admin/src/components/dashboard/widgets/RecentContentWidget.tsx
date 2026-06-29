import type { WidgetServerProps } from "payload";

import { MapnaWidgetCard } from "@/components/dashboard/MapnaWidgetCard";
import { resolveLocalizedString } from "@/lib/resolveLocalizedString";

type RecentItem = {
  collection: "pages" | "news" | "publications";
  href: string;
  id: string;
  status: string;
  title: string;
  updatedAt: string;
};

function formatStatus(status: string | null | undefined): string {
  if (!status) return "Draft";
  return status.charAt(0).toUpperCase() + status.slice(1);
}

export default async function RecentContentWidget({ req }: WidgetServerProps) {
  const { payload } = req;

  const [pages, news, publications] = await Promise.all([
    payload.find({
      collection: "pages",
      depth: 0,
      limit: 5,
      sort: "-updatedAt",
    }),
    payload.find({
      collection: "news",
      depth: 0,
      limit: 5,
      sort: "-updatedAt",
    }),
    payload.find({
      collection: "publications",
      depth: 0,
      limit: 5,
      sort: "-updatedAt",
    }),
  ]);

  const items: RecentItem[] = [
    ...pages.docs.map((doc) => ({
      collection: "pages" as const,
      href: `/admin/collections/pages/${doc.id}`,
      id: doc.id,
      status: formatStatus(doc.status),
      title: resolveLocalizedString(doc.title),
      updatedAt: doc.updatedAt,
    })),
    ...news.docs.map((doc) => ({
      collection: "news" as const,
      href: `/admin/collections/news/${doc.id}`,
      id: doc.id,
      status: formatStatus(doc.status),
      title: resolveLocalizedString(doc.title),
      updatedAt: doc.updatedAt,
    })),
    ...publications.docs.map((doc) => ({
      collection: "publications" as const,
      href: `/admin/collections/publications/${doc.id}`,
      id: doc.id,
      status: formatStatus(doc.status),
      title: resolveLocalizedString(doc.title),
      updatedAt: doc.updatedAt,
    })),
  ]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 5);

  return (
    <MapnaWidgetCard title="Recent Content">
      {items.length === 0 ? (
        <p className="mapna-widget__empty">No content yet.</p>
      ) : (
        <ul className="mapna-widget__list">
          {items.map((item) => (
            <li key={`${item.collection}-${item.id}`} className="mapna-widget__list-item">
              <a className="mapna-widget__list-link" href={item.href}>
                {item.title}
              </a>
              <span className="mapna-widget__badge">{item.status}</span>
            </li>
          ))}
        </ul>
      )}
    </MapnaWidgetCard>
  );
}
