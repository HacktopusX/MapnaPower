import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { JsonLd } from "@/components/seo/JsonLd";
import { UmamiAnalytics } from "@/components/UmamiAnalytics";
import { NewsSearchProvider } from "@/components/search/NewsSearchProvider";
import { IntlProvider } from "@/providers/IntlProvider";
import { routing } from "@/i18n/routing";
import {
  buildSiteGraphSchema,
  DEFAULT_DESCRIPTION,
  getSiteUrl,
  SITE_NAME,
  SITE_TAGLINE,
} from "@/lib/seo/metadata";
import { isRtlLocale, openGraphLocale, type Locale } from "@mapna/config/i18n";
import { fontVariables } from "../fonts";
import "@mapna/ui/globals.css";
import "@mapna/ui/scrollbar.css";
import "../globals.css";

import enMessages from "../../../messages/en.json";
import faMessages from "../../../messages/fa.json";

const messagesByLocale = {
  en: enMessages,
  fa: faMessages,
} as const;

const skipToContentByLocale: Record<Locale, string> = {
  en: enMessages.common.skipToContent,
  fa: faMessages.common.skipToContent,
};

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;

  return {
    metadataBase: getSiteUrl(),
    title: {
      default: `${SITE_NAME} — ${SITE_TAGLINE}`,
      template: `%s — ${SITE_NAME}`,
    },
    description: DEFAULT_DESCRIPTION,
    openGraph: {
      siteName: SITE_NAME,
      locale: openGraphLocale(locale),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
    },
  };
}

const siteSchema = buildSiteGraphSchema();

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const dir = isRtlLocale(locale) ? "rtl" : "ltr";
  const messages = messagesByLocale[locale as Locale];

  return (
    <html lang={locale} dir={dir} className={fontVariables} suppressHydrationWarning>
      <body className="bg-bg-dark text-text-primary">
        <JsonLd data={siteSchema} />
        <Suspense fallback={null}>
          <IntlProvider locale={locale as Locale} messages={messages}>
            <NewsSearchProvider>
              <UmamiAnalytics />
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[2000] focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
              >
                {skipToContentByLocale[locale as Locale]}
              </a>
              {children}
            </NewsSearchProvider>
          </IntlProvider>
        </Suspense>
      </body>
    </html>
  );
}
