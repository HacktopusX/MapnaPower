import { BreakingNewsDock } from "@/app/_components/BreakingNewsToast";
import { getBreakingNewsToasts } from "@/lib/cms/payload";

export async function BreakingNewsSection() {
  const breakingNews = await getBreakingNewsToasts();

  if (breakingNews.length === 0) {
    return null;
  }

  return <BreakingNewsDock articles={breakingNews} />;
}
