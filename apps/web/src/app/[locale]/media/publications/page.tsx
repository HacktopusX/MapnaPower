import type { Metadata } from "next";

import type { Locale } from "@mapna/config/i18n";

import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildPublicationImageBySlug,
  resolvePublicationFeaturedImageUrl,
} from "@/lib/cms/media";
import {
  getFeaturedPublication,
  getPublicationsByCategory,
  publicationImageUrl,
  type Publication,
} from "@/lib/content/media/publications";
import { getPublishedPublications } from "@/lib/cms/payload";
import { buildPageGraphSchema, buildPageMetadata } from "@/lib/seo/metadata";
import { PublicationsIntroSection } from "./_components/PublicationsIntroSection";
import { PublicationsFeedSection } from "./_components/PublicationsFeedSection";

const PATH = "/media/publications";
const TITLE = "Publications";
const DESCRIPTION =
  "Technical papers, engineering insights, and industry perspectives from MAPNA Group — power systems, sustainability, R&D, and corporate strategy.";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  return buildPageMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    locale,
  });
}

const pageSchema = buildPageGraphSchema(TITLE, DESCRIPTION, PATH, [
  { name: "Home", path: "/" },
  { name: "Media", path: "/media/news" },
  { name: TITLE, path: PATH },
]);

const CATEGORY_LABELS: Record<string, string> = {
  technology: "Technology",
  engineering: "Engineering",
  sustainability: "Sustainability",
  research: "Research & Development",
  corporate: "Corporate",
};

function mergePublications(cmsDocs: Awaited<ReturnType<typeof getPublishedPublications>>): Publication[] {
  const staticBySlug = new Map(getPublicationsByCategory("all").map((p) => [p.slug, p]));

  for (const doc of cmsDocs) {
    const existing = staticBySlug.get(doc.slug);
    const category = (doc.category ?? existing?.category ?? "corporate") as Publication["category"];

    staticBySlug.set(doc.slug, {
      slug: doc.slug,
      title: doc.title,
      excerpt: doc.excerpt ?? existing?.excerpt ?? "",
      body: existing?.body ?? [],
      category,
      categoryLabel: CATEGORY_LABELS[category] ?? category,
      tags: doc.tags?.map((t) => t.label).filter(Boolean) as string[] ?? existing?.tags ?? [],
      authorName: doc.authorName ?? existing?.authorName ?? "MAPNA Group",
      publishedAt: doc.publishedAt?.slice(0, 10) ?? existing?.publishedAt ?? "",
      readMinutes: doc.readMinutes ?? existing?.readMinutes ?? 5,
      imageSeed: existing?.imageSeed ?? doc.slug,
      featured: doc.featured ?? existing?.featured ?? false,
    });
  }

  return [...staticBySlug.values()].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export default async function PublicationsPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const cmsPublications = await getPublishedPublications(locale);
  const publications = mergePublications(cmsPublications);
  const featuredCms = cmsPublications.find((p) => p.featured) ?? cmsPublications[0];
  const featuredStatic = publications.find((p) => p.featured) ?? getFeaturedPublication();
  const featured = featuredCms
    ? publications.find((p) => p.slug === featuredCms.slug) ?? featuredStatic
    : featuredStatic;

  const featuredImageUrl = featuredCms
    ? resolvePublicationFeaturedImageUrl(featuredCms, 1680, 720)
    : publicationImageUrl(featured.imageSeed, 1680, 720);

  const imageBySlug = {
    ...Object.fromEntries(
      publications.map((p) => [
        p.slug,
        publicationImageUrl(p.imageSeed, 640, 400),
      ]),
    ),
    ...buildPublicationImageBySlug(cmsPublications, 640, 400),
    [featured.slug]: featuredImageUrl,
  };

  return (
    <>
      <JsonLd data={pageSchema} />
      <PublicationsIntroSection imageUrl={featuredImageUrl} publication={featured} />
      <PublicationsFeedSection imageBySlug={imageBySlug} publications={publications} />
    </>
  );
}
