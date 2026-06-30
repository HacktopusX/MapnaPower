import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/JsonLd";
import { ensureRequestLocale } from "@/lib/i18n/request-locale";
import { StructureDiagramSection } from "./_components/StructureDiagramSection";
import { StructureIntroSection } from "./_components/StructureIntroSection";
import { generateMetadata as resolveMetadata, pageSchema } from "./index";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = ensureRequestLocale((await params).locale);
  return resolveMetadata(locale);
}

export default function StructurePage() {
  return (
    <>
      <JsonLd data={pageSchema} />
      <StructureIntroSection />
      <StructureDiagramSection />
    </>
  );
}
