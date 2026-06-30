import type { Metadata } from "next";

import { StatsBar } from "@/app/_components/StatsBar";
import { JsonLd } from "@/components/seo/JsonLd";
import { ensureRequestLocale } from "@/lib/i18n/request-locale";
import { RD_PORTFOLIO_STATS } from "@/lib/content/company/rd";
import { RdContentSlider } from "./_components/RdContentSlider";
import { RdHero } from "./_components/RdHero";
import { RdMapSection } from "./_components/RdMapSection";
import { generateMetadata as resolveMetadata, pageSchema } from "./index";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = ensureRequestLocale((await params).locale);
  return resolveMetadata(locale);
}

export default function ResearchDevelopmentPage() {
  return (
    <>
      <JsonLd data={pageSchema} />
      <RdHero />
      <StatsBar stats={[...RD_PORTFOLIO_STATS]} size="compact" />
      <RdMapSection />
      <RdContentSlider />
    </>
  );
}
