import { Suspense } from "react";

import { NavBarLoader } from "@/components/NavBarLoader";
import { ScrollToTop } from "@/components/ScrollToTop";
import { SiteFooter } from "@/components/SiteFooter";

export default function CompanyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Suspense fallback={null}>
        <NavBarLoader />
      </Suspense>
      <main id="main-content" className="text-text-on-light">
        {children}
      </main>
      <SiteFooter />
      <ScrollToTop />
    </>
  );
}
