import type { Metadata } from "next";

import { RdContentSlider } from "@/components/rd/RdContentSlider";
import { RdIntroSection } from "@/components/rd/RdIntroSection";
import { ScrollToTop } from "@/components/ScrollToTop";
import { SiteFooter } from "@/components/SiteFooter";
import { StickyNav } from "@/components/StickyNav";

export const metadata: Metadata = {
  title: "Research & Development — MAPNA Group",
  description:
    "MAPNA Group research and development — product roadmaps, technology management, knowledge sharing, and indigenous innovation across power and rail industries.",
};

export default function ResearchDevelopmentPage() {
  return (
    <>
      <StickyNav />
      <main id="main-content" className="text-text-on-light">
        <RdIntroSection />
        <RdContentSlider />
      </main>
      <SiteFooter />
      <ScrollToTop />
    </>
  );
}
