import type { Locale } from "@mapna/config/i18n";

import type { ExploreGridProps } from "@/app/_components/ExploreGrid";
import type { FieldsOfActivityProps } from "@/app/_components/FieldsOfActivity";
import type { HeroSectionProps } from "@/app/_components/HeroSection";
import type { LeadershipQuoteProps } from "@/app/_components/LeadershipQuote";
import type { StatsBarProps } from "@/app/_components/StatsBar";
import { HERO_POWERPLANT_IMAGE } from "@/lib/assets/images";

import { getMessages } from "./get-messages";

const FIELD_IMAGES = [
  "https://picsum.photos/seed/turbine/480/640",
  "https://picsum.photos/seed/pipeline/480/640",
  "https://picsum.photos/seed/railway/480/640",
  "https://picsum.photos/seed/infrastructure/480/640",
] as const;

const EXPLORE_IMAGES = [
  "https://picsum.photos/seed/turbine/800/600",
  "https://picsum.photos/seed/powerplant/800/600",
  "https://picsum.photos/seed/engineering/800/600",
  "https://picsum.photos/seed/infrastructure/800/600",
] as const;

export type HomeStaticContent = {
  hero: HeroSectionProps;
  fields: FieldsOfActivityProps & {
    title: string;
    engineering: string;
    progress: string;
  };
  explore: ExploreGridProps;
  stats: StatsBarProps;
  quote: LeadershipQuoteProps;
  mapLabel: string;
};

export function getHomeStaticContent(locale: Locale): HomeStaticContent {
  const { home } = getMessages(locale);

  return {
    hero: {
      eyebrow: home.hero.eyebrow,
      headline: home.hero.headline,
      body: home.hero.body,
      ctaLabel: home.hero.ctaLabel,
      ctaHref: "#fields",
      imageUrl: HERO_POWERPLANT_IMAGE,
      imageAlt: home.hero.imageAlt,
    },
    fields: {
      title: home.fields.title,
      engineering: home.fields.engineering,
      progress: home.fields.progress,
      intro: home.fields.intro,
      cards: home.fields.cards.map((card, index) => ({
        label: card.label,
        href: card.href,
        imageUrl: FIELD_IMAGES[index] ?? FIELD_IMAGES[0],
      })),
    },
    explore: {
      tiles: home.explore.tiles.map((tile, index) => ({
        title: tile.title,
        subtitle: tile.subtitle,
        href: tile.href,
        imageUrl: EXPLORE_IMAGES[index] ?? EXPLORE_IMAGES[0],
        badge: tile.badge,
      })),
    },
    stats: {
      stats: home.stats.items.map((item) => ({
        value: item.value,
        suffix: item.suffix,
        label: item.label,
      })),
    },
    quote: {
      quote: home.quote.text,
      name: home.quote.name,
      title: home.quote.role,
      imageUrl: "https://picsum.photos/seed/portrait/480/600",
    },
    mapLabel: home.hero.mapLabel,
  };
}
