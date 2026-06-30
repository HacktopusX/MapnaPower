import type { Locale } from "@mapna/config/i18n";

import { ExploreGrid } from "../ExploreGrid";
import { FieldsOfActivity } from "../FieldsOfActivity";
import { HeroSection } from "../HeroSection";
import { LeadershipQuote } from "../LeadershipQuote";
import { StatsBar } from "../StatsBar";
import { getHomeStaticContent } from "@/lib/i18n/home-static";

type StaticHomeFallbackProps = {
  locale: Locale;
};

/** Localized homepage when CMS is offline (same order as seeded layout). */
export function StaticHomeFallback({ locale }: StaticHomeFallbackProps) {
  const content = getHomeStaticContent(locale);

  return (
    <>
      <HeroSection {...content.hero} mapLabel={content.mapLabel} />
      <FieldsOfActivity
        title={content.fields.title}
        engineering={content.fields.engineering}
        progress={content.fields.progress}
        intro={content.fields.intro}
        cards={content.fields.cards}
      />
      <ExploreGrid tiles={content.explore.tiles} />
      <StatsBar stats={content.stats.stats} />
      <LeadershipQuote {...content.quote} />
    </>
  );
}
