import type { Metadata } from "next";

import type { Locale } from "@mapna/config/i18n";

import HomePageContent from "./_components/HomePageContent";
import { getHomePage } from "@/lib/cms/payload";
import { getMessages } from "@/lib/i18n/get-messages";
import {
  buildPageMetadata,
  DEFAULT_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
} from "@/lib/seo/metadata";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;

  if (locale === "fa") {
    const { home } = getMessages("fa");
    return buildPageMetadata({
      title: `${SITE_NAME} — ${home.hero.headline}`,
      description: home.hero.body,
      path: "/",
      absoluteTitle: true,
      locale,
    });
  }

  const page = await getHomePage(locale);
  const title =
    page?.metaTitle?.trim() ||
    page?.title?.trim() ||
    `${SITE_NAME} — ${SITE_TAGLINE}`;
  const description = page?.metaDescription?.trim() || DEFAULT_DESCRIPTION;

  return buildPageMetadata({
    title,
    description,
    path: "/",
    absoluteTitle: true,
    locale,
  });
}

export default async function HomePage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  return <HomePageContent locale={rawLocale as Locale} />;
}
