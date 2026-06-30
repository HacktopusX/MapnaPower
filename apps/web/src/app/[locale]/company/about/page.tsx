import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/JsonLd";
import { ensureRequestLocale } from "@/lib/i18n/request-locale";
import { AboutHero } from "./_components/AboutHero";
import { AboutHistorySection } from "./_components/AboutHistorySection";
import { AboutHonorsSection } from "./_components/AboutHonorsSection";
import { AboutIntroSection } from "./_components/AboutIntroSection";
import { AboutPioneerSection } from "./_components/AboutPioneerSection";
import { generateMetadata as resolveMetadata, pageSchema } from "./index";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = ensureRequestLocale((await params).locale);
  return resolveMetadata(locale);
}

export default function AboutPage() {
  return (
    <>
      <JsonLd data={pageSchema} />
      <AboutHero />
      <AboutIntroSection />
      <AboutHistorySection />
      <AboutPioneerSection />
      <AboutHonorsSection />
    </>
  );
}
