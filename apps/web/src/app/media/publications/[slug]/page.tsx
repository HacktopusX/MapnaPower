import type { Metadata } from "next";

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
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PUBLICATIONS.map((publication) => ({ slug: publication.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const publication = getPublicationBySlug(slug);

  if (!publication) {
    return buildPageMetadata({
      title: "Publications",
      description: "Publication — MAPNA Group",
      path: "/media/publications",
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
  });
}

export default async function PublicationArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const publication = getPublicationBySlug(slug);
  const cmsPublication = await getCmsPublicationBySlug(slug);
  const heroImageUrl = cmsPublication
    ? resolvePublicationFeaturedImageUrl(cmsPublication, 1400, 560)
    : publication
      ? publicationImageUrl(publication.imageSeed, 1400, 560)
      : undefined;

  return <PublicationDetail slug={slug} heroImageUrl={heroImageUrl} />;
}
