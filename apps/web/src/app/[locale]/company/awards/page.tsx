import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/JsonLd";
import { ensureRequestLocale } from "@/lib/i18n/request-locale";
import { AwardsGallerySection } from "./_components/AwardsGallerySection";
import { AwardsIntroSection } from "./_components/AwardsIntroSection";
import { generateMetadata as resolveMetadata, pageSchema } from "./index";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = ensureRequestLocale((await params).locale);
  return resolveMetadata(locale);
}

export default function AwardsPage() {
  return (
    <>
      <JsonLd data={pageSchema} />
      <AwardsIntroSection />
      <AwardsGallerySection />
    </>
  );
}
