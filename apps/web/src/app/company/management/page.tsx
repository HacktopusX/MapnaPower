import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildPageGraphSchema,
  buildPageMetadata,
  COMPANY_BREADCRUMB,
} from "@/lib/seo";
import { ManagementBoardSection } from "./_components/ManagementBoardSection";
import { ManagementExecutiveSection } from "./_components/ManagementExecutiveSection";
import { ManagementMembersSlider } from "./_components/ManagementMembersSlider";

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
      <ManagementBoardSection />
      <ManagementMembersSlider />
      <ManagementExecutiveSection />
    </>
  );
}
