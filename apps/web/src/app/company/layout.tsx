import { ScrollToTop } from "@/components/ScrollToTop";
import { SiteFooter } from "@/components/SiteFooter";
import { StickyNav } from "@/components/StickyNav";

export default function CompanyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <StickyNav />
      <main id="main-content" className="text-text-on-light">
        {children}
      </main>
      <SiteFooter />
      <ScrollToTop />
    </>
  );
}
