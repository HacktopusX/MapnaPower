import type { VisitsTrend } from "@/lib/newsAnalytics";

import "./visits-trend.scss";

type VisitsTrendArrowProps = {
  trend: VisitsTrend | null;
  previous?: number | null;
  className?: string;
};

function trendTitle(trend: VisitsTrend, previous: number | null | undefined): string {
  const prior = previous ?? 0;
  if (trend === "up") return `Up from ${prior} in the prior 24 hours`;
  if (trend === "down") return `Down from ${prior} in the prior 24 hours`;
  return `Unchanged from ${prior} in the prior 24 hours`;
}

export function VisitsTrendArrow({ trend, previous, className }: VisitsTrendArrowProps) {
  if (!trend) return null;

  const classes = ["visits-trend", `visits-trend--${trend}`, className].filter(Boolean).join(" ");

  return (
    <span className={classes} title={trendTitle(trend, previous)} aria-hidden="true">
      {trend === "up" ? "↗" : trend === "down" ? "↘" : "→"}
    </span>
  );
}
