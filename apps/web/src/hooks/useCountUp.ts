"use client";

import { useEffect, useState } from "react";

import { easeOutExpo } from "@/lib/utils/easing";

type UseCountUpOptions = {
  duration?: number;
  ease?: (t: number) => number;
  respectReducedMotion?: boolean;
};

export function useCountUp(
  target: number,
  active: boolean,
  {
    duration = 1800,
    ease = easeOutExpo,
    respectReducedMotion = false,
  }: UseCountUpOptions = {},
): number {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;

    if (
      respectReducedMotion &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(target);
      return;
    }

    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setDisplay(Math.round(target * ease(progress)));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [active, target, duration, ease, respectReducedMotion]);

  return display;
}
