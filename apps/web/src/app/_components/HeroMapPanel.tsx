import { IranMap } from "@/components/maps/IranMap";
import { HERO_POWER_PLANTS } from "@/lib/heroPowerPlants";

import { HeroIranMapLayer } from "./HeroIranMapLayer";

export function HeroMapPanel() {
  return (
    <>
      <p className="hero-map-label">Power generation footprint</p>
      <div
        className="iran-map-interactive hero-iran-map"
        aria-label="MAPNA power plant locations across Iran"
      >
        <IranMap
          points={HERO_POWER_PLANTS}
          variant="dark"
          markerStyle="hero"
          fillId="hero-iran-map-fill"
        />
        <HeroIranMapLayer points={HERO_POWER_PLANTS} />
      </div>
    </>
  );
}
