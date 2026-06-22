import type { PageLayoutBlock } from "@/lib/cms-types";
import { ExploreGrid } from "../ExploreGrid";
import { FieldsOfActivity } from "../FieldsOfActivity";
import { HeroSection } from "../HeroSection";
import { LeadershipQuote } from "../LeadershipQuote";
import { NewsGlassSlider } from "../NewsGlassSlider";
import { StatsBar } from "../StatsBar";
import { picsumUrl, resolveMediaUrl } from "@/lib/cms-media";

type RenderBlocksProps = {
  blocks: PageLayoutBlock[];
};

export function RenderBlocks({ blocks }: RenderBlocksProps) {
  return (
    <>
      {blocks.map((block, index) => {
        const key = block.id ?? `${block.blockType}-${index}`;

        switch (block.blockType) {
          case "hero":
            return (
              <HeroSection
                key={key}
                eyebrow={block.eyebrow ?? undefined}
                headline={block.headline ?? undefined}
                body={block.body ?? undefined}
                ctaLabel={block.ctaLabel ?? undefined}
                ctaHref={block.ctaUrl ?? undefined}
                imageUrl={
                  resolveMediaUrl(block.background) ??
                  picsumUrl(block.imageSeed ?? "powerplant", 1920, 1080)
                }
              />
            );

          case "newsSlider":
            return (
              <NewsGlassSlider
                key={key}
                backgroundUrl={picsumUrl(block.backgroundSeed ?? "powerplant", 1920, 900)}
                items={(block.items ?? [])
                  .filter((item) => item.title)
                  .map((item) => ({
                    title: item.title!,
                    imageUrl: picsumUrl(item.imageSeed ?? "engineering", 400, 300),
                  }))}
              />
            );

          case "fieldsOfActivity":
            return (
              <FieldsOfActivity
                key={key}
                intro={block.intro ?? undefined}
                cards={(block.cards ?? [])
                  .filter((card) => card.label)
                  .map((card) => ({
                    label: card.label!,
                    href: card.href ?? "#",
                    imageUrl: picsumUrl(card.imageSeed ?? "turbine", 480, 640),
                  }))}
              />
            );

          case "exploreGrid":
            return (
              <ExploreGrid
                key={key}
                tiles={(block.tiles ?? [])
                  .filter((tile) => tile.title)
                  .map((tile) => ({
                    title: tile.title!,
                    subtitle: tile.subtitle ?? "",
                    href: tile.href ?? "#",
                    imageUrl: picsumUrl(tile.imageSeed ?? "turbine", 800, 600),
                    badge: tile.badge ?? undefined,
                  }))}
              />
            );

          case "stats":
            return (
              <StatsBar
                key={key}
                stats={(block.items ?? [])
                  .filter((item) => item.label != null && item.value != null)
                  .map((item) => ({
                    value: item.value!,
                    suffix: item.suffix ?? "",
                    label: item.label!,
                  }))}
              />
            );

          case "leadershipQuote":
            return (
              <LeadershipQuote
                key={key}
                quote={block.quote ?? undefined}
                name={block.name ?? undefined}
                title={block.title ?? undefined}
                imageUrl={
                  resolveMediaUrl(block.photo) ??
                  picsumUrl(block.imageSeed ?? "portrait", 480, 600)
                }
              />
            );

          default:
            return null;
        }
      })}
    </>
  );
}
