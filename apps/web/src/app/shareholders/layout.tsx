import { NavBar } from "@/components/NavBar";
import { ScrollToTop } from "@/components/ScrollToTop";
import { SiteFooter } from "@/components/SiteFooter";

import "@/styles/pages/shareholders.css";

export default function ShareholdersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <NavBar />
      <main id="main-content" className="text-text-on-light">
        {children}
      </main>
      <SiteFooter />
      <ScrollToTop />
    </>
  );
}
