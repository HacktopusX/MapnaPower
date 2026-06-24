"use client";

import { useEffect, useRef, useState } from "react";

import { IranMap } from "@/components/maps/IranMap";
import { HERO_POWER_PLANTS, type HeroPowerPlant } from "@/lib/maps/power-plants";

import { HeroIranMapLayer } from "./HeroIranMapLayer";

const CYCLE_MIN_MS = 3000;
const CYCLE_MAX_MS = 6000;

function randomCycleDelay() {
  return CYCLE_MIN_MS + Math.random() * (CYCLE_MAX_MS - CYCLE_MIN_MS);
}

function pickRandomPlantId(points: HeroPowerPlant[], excludeId?: string | null) {
  const pool = excludeId ? points.filter((point) => point.id !== excludeId) : points;
  if (pool.length === 0) return points[0]?.id ?? null;
  return pool[Math.floor(Math.random() * pool.length)].id;
}

type HeroMapPanelProps = {
  points?: HeroPowerPlant[];
  label?: string;
  fillId?: string;
  autoCycle?: boolean;
};

export function HeroMapPanel({
  points = HERO_POWER_PLANTS,
  label = "Power generation footprint",
  fillId = "hero-iran-map-fill",
  autoCycle = false,
}: HeroMapPanelProps) {
  const pauseCycleRef = useRef(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (!autoCycle || points.length === 0) return;

    setActiveId(pickRandomPlantId(points));

    let timeoutId: ReturnType<typeof setTimeout>;

    const scheduleNext = () => {
      timeoutId = setTimeout(() => {
        if (!pauseCycleRef.current) {
          setActiveId((current) => pickRandomPlantId(points, current));
        }
        scheduleNext();
      }, randomCycleDelay());
    };

    scheduleNext();

    return () => clearTimeout(timeoutId);
  }, [autoCycle, points]);

  return (
    <>
      <p className="hero-map-label">{label}</p>
      <div
        className="iran-map-interactive hero-iran-map"
        aria-label="MAPNA power plant locations across Iran"
      >
        <IranMap
          points={points}
          activePointId={activeId}
          variant="dark"
          markerStyle="hero"
          fillId={fillId}
        />
        <HeroIranMapLayer
          points={points}
          activeId={activeId}
          onActiveIdChange={setActiveId}
          pauseCycleRef={autoCycle ? pauseCycleRef : undefined}
          clearOnLeave={!autoCycle}
        />
      </div>
    </>
  );
}
