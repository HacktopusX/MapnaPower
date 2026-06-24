import { getLocale } from "next-intl/server";

import type { Locale } from "@mapna/config/i18n";

import { BreakingNewsDock } from "@/app/_components/BreakingNewsToast";
import { getBreakingNewsToasts } from "@/lib/cms/payload";

export async function BreakingNewsSection({ locale: localeProp }: { locale?: Locale } = {}) {
  const locale = localeProp ?? ((await getLocale()) as Locale);
  const breakingNews = await getBreakingNewsToasts(locale);

  if (breakingNews.length === 0) {
    return null;
  }

  return <BreakingNewsDock articles={breakingNews} />;
}
