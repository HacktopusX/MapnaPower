import { IranMap } from "@/components/maps/IranMap";
import { HERO_POWER_PLANTS, type HeroPowerPlant } from "@/lib/heroPowerPlants";

import { HeroIranMapLayer } from "./HeroIranMapLayer";

type HeroMapPanelProps = {
  points?: HeroPowerPlant[];
  label?: string;
  fillId?: string;
};

export function HeroMapPanel({
  points = HERO_POWER_PLANTS,
  label = "Power generation footprint",
  fillId = "hero-iran-map-fill",
}: HeroMapPanelProps) {
  return (
    <>
      <p className="hero-map-label">{label}</p>
      <div
        className="iran-map-interactive hero-iran-map"
        aria-label="MAPNA power plant locations across Iran"
      >
        <IranMap
          points={points}
          variant="dark"
          markerStyle="hero"
          fillId={fillId}
        />
        <HeroIranMapLayer points={points} />
      </div>
    </>
  );
}
