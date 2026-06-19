"use client";

import { Link } from "@payloadcms/ui";

const PERIOD_OPTIONS = [7, 30, 90] as const;

export type PeriodDays = (typeof PERIOD_OPTIONS)[number];

type AnalyticsPeriodTabsProps = {
  activeDays: PeriodDays;
  basePath: string;
};

export function AnalyticsPeriodTabs({ activeDays, basePath }: AnalyticsPeriodTabsProps) {
  return (
    <div className="mapna-analytics__periods" role="tablist" aria-label="Reporting period">
      {PERIOD_OPTIONS.map((days) => {
        const href = days === 7 ? basePath : `${basePath}?days=${days}`;
        const active = days === activeDays;
        const className = `mapna-analytics__period-link${active ? " mapna-analytics__period-link--active" : ""}`;

        if (active) {
          return (
            <span
              key={days}
              className={className}
              role="tab"
              aria-selected
            >
              {days}d
            </span>
          );
        }

        return (
          <Link
            key={days}
            className={className}
            href={href}
            prefetch={false}
            role="tab"
            aria-selected={false}
          >
            {days}d
          </Link>
        );
      })}
    </div>
  );
}
