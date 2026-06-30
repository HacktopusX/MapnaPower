/** Shared Next.js cache tags for CMS content (web + admin revalidation). */
import { LOCALES } from "./i18n";

function localeSuffix(locale?: string): string {
  return locale ? `:${locale}` : "";
}

/** Expand a tag to all configured locales (for admin revalidation). */
export function cmsTagsForAllLocales(tag: string): string[] {
  return [tag, ...LOCALES.map((locale) => `${tag}:${locale}`)];
}

export const CMS_TAGS = {
  page: (slug: string, locale?: string) => `cms:page:${slug}${localeSuffix(locale)}`,
  navigation: (locale?: string) => `cms:global:navigation${localeSuffix(locale)}`,
  newsBreaking: (locale?: string) => `cms:news:breaking${localeSuffix(locale)}`,
  newsList: (locale?: string) => `cms:news:list${localeSuffix(locale)}`,
  news: (locale?: string) => `cms:news${localeSuffix(locale)}`,
  newsSlug: (slug: string, locale?: string) => `cms:news:${slug}${localeSuffix(locale)}`,
  publicationsList: (locale?: string) => `cms:publications:list${localeSuffix(locale)}`,
  publications: (locale?: string) => `cms:publications${localeSuffix(locale)}`,
  publicationSlug: (slug: string, locale?: string) =>
    `cms:publications:${slug}${localeSuffix(locale)}`,
  shareholderReportsList: "cms:shareholder-reports:list",
  shareholderReports: "cms:shareholder-reports",
  shareholderReportSlug: (slug: string) => `cms:shareholder-reports:${slug}`,
  shareholderReportsCategory: (category: string) =>
    `cms:shareholder-reports:category:${category}`,
} as const;

