/** Shared Next.js cache tags for CMS content (web + admin revalidation). */
export const CMS_TAGS = {
  page: (slug: string) => `cms:page:${slug}`,
  navigation: "cms:global:navigation",
  newsBreaking: "cms:news:breaking",
  newsList: "cms:news:list",
  news: "cms:news",
  newsSlug: (slug: string) => `cms:news:${slug}`,
  publicationsList: "cms:publications:list",
  publications: "cms:publications",
  publicationSlug: (slug: string) => `cms:publications:${slug}`,
  shareholderReportsList: "cms:shareholder-reports:list",
  shareholderReports: "cms:shareholder-reports",
  shareholderReportSlug: (slug: string) => `cms:shareholder-reports:${slug}`,
  shareholderReportsCategory: (category: string) =>
    `cms:shareholder-reports:category:${category}`,
} as const;
