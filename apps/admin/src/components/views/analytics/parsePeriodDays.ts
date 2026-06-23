import type { PeriodDays } from "./components/AnalyticsPeriodTabs";

export function parsePeriodDays(value: unknown): PeriodDays {
  const n = Number(value);
  if (n === 30 || n === 90) return n;
  return 7;
}
