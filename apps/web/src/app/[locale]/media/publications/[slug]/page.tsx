import type { Metadata } from "next";

import { LOCALES, type Locale } from "@mapna/config/i18n";

import { JsonLd } from "@/components/seo/JsonLd";
import { resolvePublicationFeaturedImageUrl } from "@/lib/cms/media";
import {
  getPublicationBySlug,
  PUBLICATIONS,
  publicationImageUrl,
} from "@/lib/content/media/publications";
import { getPublicationBySlug as getCmsPublicationBySlug } from "@/lib/cms/payload";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { PublicationDetail } from "./_components/PublicationDetail";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    PUBLICATIONS.map((publication) => ({ locale, slug: publication.slug })),
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  const publication = getPublicationBySlug(slug);

  if (!publication) {
    return buildPageMetadata({
      title: "Publications",
      description: "Publication — MAPNA Group",
      path: "/media/publications",
      locale,
    });
  }

  return buildPageMetadata({
    title: publication.title,
    description: publication.excerpt,
    path: `/media/publications/${publication.slug}`,
    type: "article",
    publishedTime: `${publication.publishedAt}T12:00:00.000Z`,
    authors: [publication.authorName],
    section: publication.categoryLabel,
    tags: [...publication.tags],
    locale,
  });
}

export default async function PublicationArticlePage({ params }: PageProps) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  const publication = getPublicationBySlug(slug);
  const cmsPublication = await getCmsPublicationBySlug(slug, locale);
  const heroImageUrl = cmsPublication
    ? resolvePublicationFeaturedImageUrl(cmsPublication, 1400, 560)
    : publication
      ? publicationImageUrl(publication.imageSeed, 1400, 560)
      : undefined;

  return <PublicationDetail slug={slug} heroImageUrl={heroImageUrl} />;
}
