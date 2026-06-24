"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useState } from "react";

import { IranMap } from "@/components/maps/IranMap";
import {
  getRdSlideIndexByPlantId,
  RD_FACILITY_MAP_PLANTS,
  RD_GOTO_SLIDE_EVENT,
  type RdFacilityMapPlant,
} from "@/lib/content/company/rd";
import { toIranMapPercent } from "@/lib/maps/iran";

function gotoFacilitySlide(index: number) {
  window.dispatchEvent(
    new CustomEvent(RD_GOTO_SLIDE_EVENT, {
      detail: { index },
    }),
  );

  const slider = document.getElementById("rd-facility-slider");
  if (!slider) return;

  const top = slider.offsetTop + index * window.innerHeight;
  window.scrollTo({ top, behavior: "smooth" });
}

function FacilityTooltip({ plant }: { plant: RdFacilityMapPlant }) {
  return (
    <div className="rd-map-tooltip" role="tooltip">
      <div className="rd-map-tooltip__media">
        <Image
          src={plant.imageUrl}
          alt=""
          width={1448}
          height={1086}
          className="rd-map-tooltip__image"
          sizes="(min-width: 1024px) 168px, 140px"
        />
      </div>
      <p className="rd-map-tooltip__name">{plant.name}</p>
      <p className="rd-map-tooltip__location">{plant.location}</p>
      <dl className="rd-map-tooltip__stats">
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

export function RdFacilityMap() {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(null);
  const activePoint = RD_FACILITY_MAP_PLANTS.find((point) => point.id === activeId) ?? null;
  const tooltipBelow = activePoint ? activePoint.y < 20 : false;

  const tooltipTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const };

  const openSlide = (plantId: string) => {
    const index = getRdSlideIndexByPlantId(plantId);
    if (index >= 0) gotoFacilitySlide(index);
  };

  return (
    <>
      <p className="hero-map-label">Facility footprint</p>
      <div
        className="iran-map-interactive hero-iran-map"
        aria-label="MAPNA power plant locations across Iran"
      >
        <IranMap
          points={RD_FACILITY_MAP_PLANTS}
          activePointId={activeId}
          variant="dark"
          markerStyle="hero"
          fillId="rd-iran-map-fill"
        />

        <div className="iran-map-interactive__hits" aria-hidden="true">
          {RD_FACILITY_MAP_PLANTS.map((point) => {
            const position = toIranMapPercent(point);

            return (
              <button
                key={point.id}
                type="button"
                className={`iran-map-interactive__hit${activeId === point.id ? " is-active" : ""}`}
                style={position}
                aria-label={`${point.name}, ${point.capacityMw} megawatts`}
                onMouseEnter={() => setActiveId(point.id)}
                onMouseLeave={() => setActiveId(null)}
                onFocus={() => setActiveId(point.id)}
                onBlur={() => setActiveId(null)}
                onClick={() => openSlide(point.id)}
              />
            );
          })}
        </div>

        <AnimatePresence mode="popLayout">
          {activePoint ? (
            <div
              key={activePoint.id}
              className={`iran-map-interactive__tooltip-anchor rd-map-tooltip-anchor${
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
                <FacilityTooltip plant={activePoint} />
              </motion.div>
            </div>
          ) : null}
        </AnimatePresence>
      </div>
    </>
  );
}
