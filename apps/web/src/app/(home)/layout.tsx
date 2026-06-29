import { Suspense } from "react";

import { SiteFooter } from "@/components/SiteFooter";
import { NavBar } from "@/components/NavBar";
import { BreakingNewsSection } from "./_components/BreakingNewsSection";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Suspense fallback={null}>
        <NavBar />
      </Suspense>
      <Suspense fallback={null}>
        <BreakingNewsSection />
      </Suspense>
      <main id="main-content">{children}</main>
      <SiteFooter />
    </>
  );
}
