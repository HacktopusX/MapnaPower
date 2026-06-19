"use client";

import { useRef } from "react";

import { useCountUp } from "@/hooks/useCountUp";
import { useIntersectionOnce } from "@/hooks/useIntersectionOnce";
import { formatNumber } from "@/lib/format";

const DEFAULT_STATS = [
  { value: 60000, suffix: " MW", label: "Electricity Generated" },
  { value: 30, suffix: "+", label: "Years of Operation" },
  { value: 15000, suffix: "+", label: "Team Members" },
  { value: 50, suffix: "+", label: "Projects in 20+ Countries" },
];

export type StatsBarProps = {
  stats?: { value: number; suffix: string; label: string }[];
};

function StatCounter({
  value,
  suffix,
  label,
  active,
}: {
  value: number;
  suffix: string;
  label: string;
  active: boolean;
}) {
  const display = useCountUp(value, active);

  return (
    <div className="flex flex-col items-center px-4 py-6 text-center md:py-0">
      <p
        className="font-display text-[clamp(40px,5vw,72px)] font-extrabold leading-none text-white"
        aria-live="polite"
      >
        {formatNumber(display)}
        <span className="text-accent">{suffix}</span>
      </p>
      <p className="mt-3 text-sm uppercase tracking-[0.1em] text-text-muted">
        {label}
      </p>
    </div>
  );
}

export function StatsBar({ stats = DEFAULT_STATS }: StatsBarProps = {}) {
  const sectionRef = useRef<HTMLElement>(null);
  const active = useIntersectionOnce(sectionRef);

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="w-full bg-bg-dark section-padding"
    >
      <div className="container-content">
        <div className="grid grid-cols-2 gap-y-8 md:flex md:items-center md:justify-evenly">
          {stats.map((stat, index) => (
            <div key={stat.label} className="flex items-center">
              {index > 0 && (
                <div
                  className="hidden h-16 w-px bg-divider md:block"
                  aria-hidden="true"
                />
              )}
              <StatCounter {...stat} active={active} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
