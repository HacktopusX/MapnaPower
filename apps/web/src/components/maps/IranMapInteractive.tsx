"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState, type ReactNode } from "react";

import { IranMap } from "@/components/maps/IranMap";
import { toIranMapPercent, type IranMapPoint } from "@/lib/iranMap";

export type IranMapInteractiveProps<T extends IranMapPoint> = {
  points: T[];
  ariaLabel: string;
  className?: string;
  tooltipFlipBelowY?: number;
  getPointLabel?: (point: T) => string;
  renderTooltip: (point: T) => ReactNode;
};

export function IranMapInteractive<T extends IranMapPoint>({
  points,
  ariaLabel,
  className = "",
  tooltipFlipBelowY = 20,
  getPointLabel,
  renderTooltip,
}: IranMapInteractiveProps<T>) {
  const fillId = useId().replace(/:/g, "");
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(null);
  const activePoint = points.find((point) => point.id === activeId) ?? null;
  const tooltipBelow = activePoint ? activePoint.y < tooltipFlipBelowY : false;

  const tooltipTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <div className={`iran-map-interactive ${className}`.trim()} aria-label={ariaLabel}>
      <IranMap
        points={points}
        variant="dark"
        markerStyle="hero"
        activePointId={activeId}
        fillId={fillId}
      />

      <div className="iran-map-interactive__hits" aria-hidden="true">
        {points.map((point) => {
          const position = toIranMapPercent(point);

          return (
            <button
              key={point.id}
              type="button"
              className={`iran-map-interactive__hit${activeId === point.id ? " is-active" : ""}`}
              style={position}
              aria-label={getPointLabel?.(point) ?? point.id}
              onMouseEnter={() => setActiveId(point.id)}
              onMouseLeave={() => setActiveId(null)}
              onFocus={() => setActiveId(point.id)}
              onBlur={() => setActiveId(null)}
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
              {renderTooltip(activePoint)}
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
