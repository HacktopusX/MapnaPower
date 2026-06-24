"use client";

import { useRef } from "react";

import { useCountUp } from "@/hooks/useCountUp";
import { useIntersectionOnce } from "@/hooks/useIntersectionOnce";
import { formatNumber } from "@/lib/utils/format";

const DEFAULT_STATS = [
  { value: 60000, suffix: " MW", label: "Electricity Generated" },
  { value: 30, suffix: "+", label: "Years of Operation" },
  { value: 15000, suffix: "+", label: "Team Members" },
  { value: 50, suffix: "+", label: "Projects in 20+ Countries" },
];

export type StatsBarProps = {
  stats?: { value: number; suffix: string; label: string }[];
  size?: "default" | "compact";
};

function StatCounter({
  value,
  suffix,
  label,
  active,
  compact = false,
}: {
  value: number;
  suffix: string;
  label: string;
  active: boolean;
  compact?: boolean;
}) {
  const display = useCountUp(value, active);

  return (
    <div className={`flex flex-col items-center text-center ${compact ? "px-3 py-3" : "px-4 py-6 md:py-0"}`}>
      <p
        className={`font-display font-extrabold leading-none text-white ${
          compact
            ? "text-[clamp(28px,3.5vw,44px)]"
            : "text-[clamp(40px,5vw,72px)]"
        }`}
        aria-live="polite"
      >
        {formatNumber(display)}
        <span className="text-accent">{suffix}</span>
      </p>
      <p
        className={`mt-2 uppercase tracking-[0.1em] text-text-muted ${
          compact ? "text-[11px] leading-snug" : "mt-3 text-sm"
        }`}
      >
        {label}
      </p>
    </div>
  );
}

export function StatsBar({ stats = DEFAULT_STATS, size = "default" }: StatsBarProps = {}) {
  const compact = size === "compact";
  const sectionRef = useRef<HTMLElement>(null);
  const active = useIntersectionOnce(sectionRef);

  return (
    <section
      id="stats"
      ref={sectionRef}
      className={`w-full bg-bg-dark ${compact ? "py-10 md:py-12" : "section-padding"}`}
    >
      <div className="container-content">
        <div className={`grid grid-cols-2 ${compact ? "gap-y-5" : "gap-y-8"} md:flex md:items-center md:justify-evenly`}>
          {stats.map((stat, index) => (
            <div key={stat.label} className="flex items-center">
              {index > 0 && (
                <div
                  className={`hidden w-px bg-divider md:block ${compact ? "h-10" : "h-16"}`}
                  aria-hidden="true"
                />
              )}
              <StatCounter {...stat} active={active} compact={compact} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
