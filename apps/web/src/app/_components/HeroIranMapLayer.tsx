"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import type { MutableRefObject } from "react";

import { toIranMapPercent } from "@/lib/iranMap";
import type { HeroPowerPlant } from "@/lib/heroPowerPlants";

function PlantTooltip({ plant }: { plant: HeroPowerPlant }) {
  return (
    <div className="hero-map-tooltip" role="tooltip">
      <div className="hero-map-tooltip__media">
        <Image
          src={plant.imageUrl}
          alt=""
          width={1448}
          height={1086}
          className="hero-map-tooltip__image"
          sizes="(min-width: 1024px) 168px, 140px"
        />
      </div>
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

type HeroIranMapLayerProps = {
  points: HeroPowerPlant[];
  activeId: string | null;
  onActiveIdChange: (id: string | null) => void;
  pauseCycleRef?: MutableRefObject<boolean>;
  clearOnLeave?: boolean;
};

export function HeroIranMapLayer({
  points,
  activeId,
  onActiveIdChange,
  pauseCycleRef,
  clearOnLeave = true,
}: HeroIranMapLayerProps) {
  const prefersReducedMotion = useReducedMotion();
  const activePoint = points.find((point) => point.id === activeId) ?? null;
  const tooltipBelow = activePoint ? activePoint.y < 20 : false;

  const tooltipTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const };

  const pauseCycle = () => {
    if (pauseCycleRef) pauseCycleRef.current = true;
  };

  const resumeCycle = () => {
    if (pauseCycleRef) pauseCycleRef.current = false;
  };

  return (
    <>
      <div className="iran-map-interactive__hits" aria-hidden="true">
        {points.map((point) => {
          const position = toIranMapPercent(point);

          return (
            <button
              key={point.id}
              type="button"
              className={`iran-map-interactive__hit${activeId === point.id ? " is-active" : ""}`}
              style={position}
              aria-label={`${point.name}, ${point.capacityMw} megawatts`}
              onMouseEnter={() => {
                pauseCycle();
                onActiveIdChange(point.id);
              }}
              onMouseLeave={() => {
                resumeCycle();
                if (clearOnLeave) onActiveIdChange(null);
              }}
              onFocus={() => {
                pauseCycle();
                onActiveIdChange(point.id);
              }}
              onBlur={() => {
                resumeCycle();
                if (clearOnLeave) onActiveIdChange(null);
              }}
            />
          );
        })}
      </div>

      <AnimatePresence mode="popLayout">
        {activePoint ? (
          <div
            key={activePoint.id}
            className={`iran-map-interactive__tooltip-anchor${
              tooltipBelow ? " iran-map-interactive__tooltip-anchor--below" : ""
            }`}
            style={toIranMapPercent(activePoint)}
          >
            <motion.div
              className="iran-map-interactive__tooltip-motion"
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: tooltipBelow ? 10 : -10, scale: 0.94 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, y: tooltipBelow ? 8 : -8, scale: 0.96 }
              }
              transition={tooltipTransition}
            >
              <PlantTooltip plant={activePoint} />
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
