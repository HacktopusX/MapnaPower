import { JsonLd } from "@/components/seo/JsonLd";
import { CONTACT_PAGE } from "@/lib/content/shareholders";
import { buildPageGraphSchema, buildPageMetadata } from "@/lib/seo/metadata";

import { ShareholdersContactView } from "../_components/ShareholdersContactView";

export const metadata = buildPageMetadata({
  title: CONTACT_PAGE.title,
  description: CONTACT_PAGE.description,
  path: CONTACT_PAGE.path,
});

const pageSchema = buildPageGraphSchema(
  CONTACT_PAGE.title,
  CONTACT_PAGE.description,
  CONTACT_PAGE.path,
  [
    { name: "Home", path: "/" },
    { name: "Shareholders", path: "/shareholders" },
    { name: CONTACT_PAGE.title, path: CONTACT_PAGE.path },
  ],
);

export default function ContactPage() {
  return (
    <>
      <JsonLd data={pageSchema} />
      <ShareholdersContactView />
    </>
  );
}
