import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/JsonLd";
import { ensureRequestLocale } from "@/lib/i18n/request-locale";
import { ManagementBoardSection } from "./_components/ManagementBoardSection";
import { ManagementExecutiveSection } from "./_components/ManagementExecutiveSection";
import { ManagementMembersGrid } from "./_components/ManagementMembersGrid";
import { generateMetadata as resolveMetadata, pageSchema } from "./index";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = ensureRequestLocale((await params).locale);
  return resolveMetadata(locale);
}

export default function ManagementPage() {
  return (
    <>
      <JsonLd data={pageSchema} />
      <ManagementBoardSection />
      <ManagementMembersGrid />
      <ManagementExecutiveSection />
    </>
  );
}
