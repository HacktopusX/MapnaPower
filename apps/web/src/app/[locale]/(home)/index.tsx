import type { Metadata } from "next";

import type { Locale } from "@mapna/config/i18n";

import { buildPageMetadata, DEFAULT_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/lib/seo/metadata";
import { getHomePage } from "@/lib/cms/payload";
import { resolveCmsString } from "@/lib/cms/resolve-string";
import { getMessages } from "@/lib/i18n/get-messages";

export const PATH = "/";

export async function generateMetadata(locale: Locale): Promise<Metadata> {
  if (locale === "fa") {
    const { home } = getMessages("fa");
    return buildPageMetadata({
      title: `${SITE_NAME} — ${home.hero.headline}`,
      description: home.hero.body,
      path: PATH,
      absoluteTitle: true,
      locale,
    });
  }

  const page = await getHomePage(locale);
  const title =
    page?.metaTitle?.trim() ||
    resolveCmsString(page?.title, locale) ||
    `${SITE_NAME} — ${SITE_TAGLINE}`;
  const description = page?.metaDescription?.trim() || DEFAULT_DESCRIPTION;

  return buildPageMetadata({
    title,
    description,
    path: PATH,
    absoluteTitle: true,
    locale,
  });
}

