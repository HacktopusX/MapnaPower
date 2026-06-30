import { Suspense } from "react";

import { NavBarLoader } from "@/components/NavBarLoader";
import { ScrollToTop } from "@/components/ScrollToTop";
import { SiteFooter } from "@/components/SiteFooter";
import { ensureRequestLocale } from "@/lib/i18n/request-locale";

import "@/styles/pages/shareholders.css";

type ShareholdersLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function ShareholdersLayout({ children, params }: ShareholdersLayoutProps) {
  const locale = ensureRequestLocale((await params).locale);

  return (
    <>
      <Suspense fallback={null}>
        <NavBarLoader locale={locale} />
      </Suspense>
      <main id="main-content" className="text-text-on-light">
        {children}
      </main>
      <SiteFooter />
      <ScrollToTop />
    </>
  );
}
