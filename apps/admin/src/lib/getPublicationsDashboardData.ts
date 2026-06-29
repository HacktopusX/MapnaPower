import type { Payload } from "payload";

import { PUBLICATION_CATEGORIES } from "@/collections/Publications";
import { resolveLocalizedString, type LocalizedValue } from "@/lib/resolveLocalizedString";

export type PublicationRow = {
  id: string;
  title: string;
  slug: string;
  category: string;
  categoryLabel: string;
  status: string;
  publishedAt: string | null;
  featured: boolean;
  authorName: string | null;
  readMinutes: number | null;
};

export type PublicationsDashboardData = {
  publications: PublicationRow[];
  featuredPublication: PublicationRow | null;
  publishedCount: number;
  featuredCount: number;
};

const CATEGORY_LABELS = Object.fromEntries(
  PUBLICATION_CATEGORIES.map((option) => [option.value, option.label]),
);

function mapPublication(doc: {
  id: string | number;
  title: LocalizedValue;
  slug: LocalizedValue;
  category: string;
  status?: string | null;
  publishedAt?: string | null;
  featured?: boolean | null;
  authorName?: LocalizedValue;
  readMinutes?: number | null;
}): PublicationRow {
  return {
    id: String(doc.id),
    title: resolveLocalizedString(doc.title),
    slug: resolveLocalizedString(doc.slug),
    category: doc.category,
    categoryLabel: CATEGORY_LABELS[doc.category] ?? doc.category,
    status: doc.status ?? "draft",
    publishedAt: doc.publishedAt ?? null,
    featured: Boolean(doc.featured),
    authorName: resolveLocalizedString(doc.authorName) || null,
    readMinutes: doc.readMinutes ?? null,
  };
}

export async function getPublicationsDashboardData(
  payload: Payload,
): Promise<PublicationsDashboardData> {
  const { docs } = await payload.find({
    collection: "publications",
    sort: "-publishedAt",
    limit: 200,
    overrideAccess: true,
  });

  const publications = docs.map(mapPublication);
  const featuredPublication = publications.find((publication) => publication.featured) ?? null;

  return {
    publications,
    featuredPublication,
    featuredCount: featuredPublication ? 1 : 0,
    publishedCount: publications.filter((publication) => publication.status === "published").length,
  };
}
