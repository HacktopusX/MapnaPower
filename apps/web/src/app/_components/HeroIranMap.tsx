"use client";

import { IranMapInteractive } from "@/components/maps/IranMapInteractive";
import { HERO_POWER_PLANTS, type HeroPowerPlant } from "@/lib/heroPowerPlants";

function PlantTooltip({ plant }: { plant: HeroPowerPlant }) {
  return (
    <div className="hero-map-tooltip" role="tooltip">
      <p className="hero-map-tooltip__name">{plant.name}</p>
      <p className="hero-map-tooltip__location">{plant.location}</p>
      <dl className="hero-map-tooltip__stats">
        <div>
          <dt>Capacity</dt>
          <dd>{plant.capacityMw.toLocaleString()} MW</dd>
        </div>
        <div>
          <dt>Type</dt>
          <dd>{plant.type}</dd>
        </div>
        <div>
          <dt>Commissioned</dt>
          <dd>{plant.commissioned}</dd>
        </div>
      </dl>
    </div>
  );
}

export function HeroIranMap() {
  return (
    <IranMapInteractive
      points={HERO_POWER_PLANTS}
      ariaLabel="MAPNA power plant locations across Iran"
      className="hero-iran-map"
      getPointLabel={(plant) => `${plant.name}, ${plant.capacityMw} megawatts`}
      renderTooltip={(plant) => <PlantTooltip plant={plant} />}
    />
  );
}
