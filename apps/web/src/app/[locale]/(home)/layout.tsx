import { Suspense } from "react";

import { SiteFooter } from "@/components/SiteFooter";
import { NavBarLoader } from "@/components/NavBarLoader";
import { BreakingNewsSection } from "./_components/BreakingNewsSection";
import "@/styles/components/hero.css";
import "@/styles/components/explore-grid.css";
import "@/styles/components/breaking-news.css";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Suspense fallback={null}>
        <NavBarLoader />
      </Suspense>
      <Suspense fallback={null}>
        <BreakingNewsSection />
      </Suspense>
      <main id="main-content">{children}</main>
      <SiteFooter />
    </>
  );
}
