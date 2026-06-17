import type { Metadata } from "next";

import { AwardsGallerySection } from "@/components/awards/AwardsGallerySection";
import { AwardsIntroSection } from "@/components/awards/AwardsIntroSection";
import { ScrollToTop } from "@/components/ScrollToTop";
import { SiteFooter } from "@/components/SiteFooter";
import { StickyNav } from "@/components/StickyNav";

export const metadata: Metadata = {
  title: "Awards & Honors — MAPNA Group",
  description:
    "MAPNA Group awards and honors — corporate recognition, industry awards, and excellence certifications earned over nearly three decades of operation.",
};

export default function AwardsPage() {
  return (
    <>
      <StickyNav />
      <main id="main-content" className="text-text-on-light">
        <AwardsIntroSection />
        <AwardsGallerySection />
      </main>
      <SiteFooter />
      <ScrollToTop />
    </>
  );
}
