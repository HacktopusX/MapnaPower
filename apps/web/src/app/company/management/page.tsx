import type { Metadata } from "next";

import { ManagementBoardSection } from "@/components/management/ManagementBoardSection";
import { ManagementExecutiveSection } from "@/components/management/ManagementExecutiveSection";
import { ManagementMembersSlider } from "@/components/management/ManagementMembersSlider";
import { ScrollToTop } from "@/components/ScrollToTop";
import { SiteFooter } from "@/components/SiteFooter";
import { StickyNav } from "@/components/StickyNav";

export const metadata: Metadata = {
  title: "Management Team — MAPNA Group",
  description:
    "MAPNA Group management team — Board of Directors, executive board, and working groups guiding strategy and governance across the industrial group.",
};

export default function ManagementPage() {
  return (
    <>
      <StickyNav />
      <main id="main-content" className="text-text-on-light">
        <ManagementBoardSection />
        <ManagementMembersSlider />
        <ManagementExecutiveSection />
      </main>
      <SiteFooter />
      <ScrollToTop />
    </>
  );
}
