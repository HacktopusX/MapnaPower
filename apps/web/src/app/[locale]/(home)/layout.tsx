import { Suspense } from "react";

import { SiteFooter } from "@/components/SiteFooter";
import { NavBarLoader } from "@/components/NavBarLoader";
import { ensureRequestLocale } from "@/lib/i18n/request-locale";

import { BreakingNewsSection } from "./_components/BreakingNewsSection";

type HomeLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function HomeLayout({ children, params }: HomeLayoutProps) {
  const locale = ensureRequestLocale((await params).locale);

  return (
    <>
      <Suspense fallback={null}>
        <NavBarLoader locale={locale} />
      </Suspense>
      <Suspense fallback={null}>
        <BreakingNewsSection locale={locale} />
      </Suspense>
      <main id="main-content">{children}</main>
      <SiteFooter />
    </>
  );
}
