import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { UmamiAnalytics } from "@/components/UmamiAnalytics";
import { NewsSearchProvider } from "@/components/search/NewsSearchProvider";
import { LocaleProvider } from "@/providers/LocaleProvider";
import {
  buildSiteGraphSchema,
  DEFAULT_DESCRIPTION,
  getSiteUrl,
  SITE_NAME,
  SITE_TAGLINE,
} from "@/lib/seo/metadata";
import { fontVariables } from "./fonts";
import "@mapna/ui/globals.css";
import "@mapna/ui/scrollbar.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: `${SITE_NAME} — ${SITE_TAGLINE}`,
    template: `%s — ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  openGraph: {
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const siteSchema = buildSiteGraphSchema();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" className={fontVariables} suppressHydrationWarning>
      <body className="bg-bg-dark text-text-primary">
        <JsonLd data={siteSchema} />
        <LocaleProvider>
          <NewsSearchProvider>
            <UmamiAnalytics />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[2000] focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
            >
              Skip to content
            </a>
            {children}
          </NewsSearchProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
