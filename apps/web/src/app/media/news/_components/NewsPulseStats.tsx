"use client";

import { useRef } from "react";

import { useCountUp } from "@/hooks/useCountUp";
import { useIntersectionOnce } from "@/hooks/useIntersectionOnce";
import { easeOutCubic } from "@/lib/utils/easing";
import { formatNumber } from "@/lib/utils/format";

type PulseStat = {
  value: number;
  suffix: string;
  label: string;
};

function AnimatedStat({ value, suffix, label }: PulseStat) {
  const ref = useRef<HTMLDivElement>(null);
  const started = useIntersectionOnce(ref);
  const display = useCountUp(value, started, {
    duration: 1200,
    ease: easeOutCubic,
    respectReducedMotion: true,
  });

  return (
    <div ref={ref} className="news-pulse-stat">
      <p className="news-pulse-stat-value font-display">
        {formatNumber(display)}
        {suffix && <span className="news-pulse-stat-suffix">{suffix}</span>}
      </p>
      <p className="news-pulse-stat-label">{label}</p>
    </div>
  );
}

export function NewsPulseStats({ stats }: { stats: readonly PulseStat[] }) {
  return (
    <div className="news-pulse-grid">
      {stats.map((stat) => (
        <AnimatedStat key={stat.label} {...stat} />
      ))}
    </div>
  );
}
