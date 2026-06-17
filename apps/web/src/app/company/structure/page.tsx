import type { Metadata } from "next";

import { ScrollToTop } from "@/components/ScrollToTop";
import { SiteFooter } from "@/components/SiteFooter";
import { StickyNav } from "@/components/StickyNav";
import { StructureDiagramSection } from "@/components/structure/StructureDiagramSection";
import { StructureIntroSection } from "@/components/structure/StructureIntroSection";

export const metadata: Metadata = {
  title: "Organizational Structure — MAPNA Group",
  description:
    "MAPNA Group organizational structure — corporate governance, business divisions, and operational framework across 70+ subsidiaries.",
};

export default function StructurePage() {
  return (
    <>
      <StickyNav />
      <main id="main-content" className="text-text-on-light">
        <StructureIntroSection />
        <StructureDiagramSection />
      </main>
      <SiteFooter />
      <ScrollToTop />
    </>
  );
}
