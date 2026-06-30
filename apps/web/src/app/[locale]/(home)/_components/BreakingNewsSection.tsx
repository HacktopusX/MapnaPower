import type { Locale } from "@mapna/config/i18n";

import { BreakingNewsDock } from "@/app/_components/BreakingNewsToast";
import { getBreakingNewsToasts } from "@/lib/cms/payload";

type BreakingNewsSectionProps = {
  locale: Locale;
};

export async function BreakingNewsSection({ locale }: BreakingNewsSectionProps) {
  const breakingNews = await getBreakingNewsToasts(locale);

  if (breakingNews.length === 0) {
    return null;
  }

  return <BreakingNewsDock articles={breakingNews} />;
}
