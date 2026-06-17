"use client";

import { useEffect, useRef, useState } from "react";

type PulseStat = {
  value: number;
  suffix: string;
  label: string;
};

function formatValue(value: number): string {
  return value.toLocaleString("en-US");
}

function AnimatedStat({ value, suffix, label }: PulseStat) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const duration = 1200;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setDisplay(Math.round(value * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [started, value]);

  return (
    <div ref={ref} className="news-pulse-stat">
      <p className="news-pulse-stat-value font-display">
        {formatValue(display)}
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
