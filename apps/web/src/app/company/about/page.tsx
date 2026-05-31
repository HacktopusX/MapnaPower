import type { Metadata } from "next";
import { StickyNav } from "@/components/StickyNav";
import { SiteFooter } from "@/components/SiteFooter";
import { ScrollToTop } from "@/components/ScrollToTop";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutIntroSection } from "@/components/about/AboutIntroSection";
import { AboutHistorySection } from "@/components/about/AboutHistorySection";
import { AboutPioneerSection } from "@/components/about/AboutPioneerSection";
import { AboutHonorsSection } from "@/components/about/AboutHonorsSection";

export const metadata: Metadata = {
  title: "About MAPNA Group — MAPNA Group",
  description:
    "Get to know MAPNA Group — a diversified industrial enterprise with 70+ subsidiaries across power, oil & gas, rail, and more.",
};

export default function AboutPage() {
  return (
    <>
      <StickyNav />
      <main id="main-content" className="text-text-on-light">
        <AboutHero />
        <AboutIntroSection />
        <AboutHistorySection />
        <AboutPioneerSection />
        <AboutHonorsSection />
      </main>
      <SiteFooter />
      <ScrollToTop />
    </>
  );
}
