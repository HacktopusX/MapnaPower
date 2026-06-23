import { SiteFooter } from "@/components/SiteFooter";
import { NavBar } from "@/components/NavBar";
import { BreakingNewsDock } from "@/app/_components/BreakingNewsToast";
import { getBreakingNewsToasts } from "@/lib/payload";
import "@/styles/components/hero.css";
import "@/styles/components/explore-grid.css";
import "@/styles/components/breaking-news.css";

export default async function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breakingNews = await getBreakingNewsToasts();

  return (
    <>
      <NavBar />
      {breakingNews.length > 0 && <BreakingNewsDock articles={breakingNews} />}
      <main id="main-content">{children}</main>
      <SiteFooter />
    </>
  );
}
