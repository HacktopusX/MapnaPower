import type { Metadata } from "next";

import { LOCALES } from "@mapna/config/i18n";

import { ensureRequestLocale } from "@/lib/i18n/request-locale";

import { resolvePublicationFeaturedImageUrl } from "@/lib/cms/media";
import { PUBLICATIONS, getPublicationBySlug, publicationImageUrl } from "@/lib/content/media/publications";
import { getPublicationBySlug as getCmsPublicationBySlug } from "@/lib/cms/payload";
import { generateMetadata as resolveMetadata } from "./index";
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
  const { slug, locale: rawLocale } = await params;
  const locale = ensureRequestLocale(rawLocale);
  return resolveMetadata(slug, locale);
}

export default async function PublicationArticlePage({ params }: PageProps) {
  const { slug, locale: rawLocale } = await params;
  const locale = ensureRequestLocale(rawLocale);
  const [cmsPublication, publication] = await Promise.all([
    getCmsPublicationBySlug(slug, locale),
    Promise.resolve(getPublicationBySlug(slug)),
  ]);
  const heroImageUrl = cmsPublication
    ? resolvePublicationFeaturedImageUrl(cmsPublication, 1400, 560)
    : publication
      ? publicationImageUrl(publication.imageSeed, 1400, 560)
      : undefined;

  return <PublicationDetail slug={slug} heroImageUrl={heroImageUrl} />;
}
