import { ManagementBoardSection } from "@/components/management/ManagementBoardSection";
import { ManagementExecutiveSection } from "@/components/management/ManagementExecutiveSection";
import { ManagementMembersSlider } from "@/components/management/ManagementMembersSlider";
import { ScrollToTop } from "@/components/ScrollToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { StickyNav } from "@/components/StickyNav";
import {
  buildPageGraphSchema,
  buildPageMetadata,
  COMPANY_BREADCRUMB,
} from "@/lib/seo";

const PATH = "/company/management";
const TITLE = "Management Team";
const DESCRIPTION =
  "MAPNA Group management team — Board of Directors, executive board, and working groups guiding strategy and governance across the industrial group.";

export const metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const pageSchema = buildPageGraphSchema(TITLE, DESCRIPTION, PATH, [
  { name: "Home", path: "/" },
  COMPANY_BREADCRUMB,
  { name: TITLE, path: PATH },
]);

export default function ManagementPage() {
  return (
    <>
      <JsonLd data={pageSchema} />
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
