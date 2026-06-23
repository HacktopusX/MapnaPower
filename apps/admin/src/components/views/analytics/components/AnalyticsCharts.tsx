"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { UmamiDailyPoint, UmamiFullStats, UmamiMetricRow } from "@/lib/umami";

const MAPNA_ACCENT = "#c8102e";
const MAPNA_DARK = "#0a1628";
const MAPNA_MUTED = "#888888";
const PIE_COLORS = ["#c8102e", "#0a1628", "#616161", "#9e9e9e", "#bdbdbd", "#d4d4d4"];

function formatShortDate(date: string): string {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function truncateLabel(label: string, max = 28): string {
  if (label.length <= max) return label;
  return `${label.slice(0, max - 1)}…`;
}

function formatTooltipNumber(value: number | string | undefined): string {
  return Number(value ?? 0).toLocaleString();
}

type ChartTooltipProps = {
  active?: boolean;
  payload?: { name?: string; value?: number; color?: string }[];
  label?: string;
};

function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null;

  return (
    <div className="mapna-analytics__tooltip">
      {label ? <p className="mapna-analytics__tooltip-label">{label}</p> : null}
      <ul className="mapna-analytics__tooltip-list">
        {payload.map((entry) => (
          <li key={entry.name} style={{ color: entry.color }}>
            <span>{entry.name}</span>
            <strong>{formatTooltipNumber(entry.value)}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

type TrafficTrendChartProps = {
  data: UmamiDailyPoint[];
};

export function TrafficTrendChart({ data }: TrafficTrendChartProps) {
  const chartData = data.map((point) => ({
    ...point,
    label: formatShortDate(point.date),
  }));

  if (chartData.length === 0) {
    return <p className="mapna-widget__empty">No daily data for this period.</p>;
  }

  return (
    <div className="mapna-analytics__chart-wrap mapna-analytics__chart-wrap--tall">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="mapnaPageviews" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={MAPNA_ACCENT} stopOpacity={0.35} />
              <stop offset="100%" stopColor={MAPNA_ACCENT} stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="mapnaVisitors" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={MAPNA_DARK} stopOpacity={0.25} />
              <stop offset="100%" stopColor={MAPNA_DARK} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(0,0,0,0.06)" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fill: MAPNA_MUTED, fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fill: MAPNA_MUTED, fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            width={44}
            tickFormatter={(v) => (v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v))}
          />
          <Tooltip content={<ChartTooltip />} />
          <Legend
            verticalAlign="top"
            height={28}
            iconType="circle"
            formatter={(value) => <span className="mapna-analytics__legend-item">{value}</span>}
          />
          <Area
            type="monotone"
            dataKey="pageviews"
            name="Page views"
            stroke={MAPNA_ACCENT}
            fill="url(#mapnaPageviews)"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: MAPNA_ACCENT }}
          />
          <Area
            type="monotone"
            dataKey="visitors"
            name="Visitors"
            stroke={MAPNA_DARK}
            fill="url(#mapnaVisitors)"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: MAPNA_DARK }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

type TopMetricsBarChartProps = {
  data: UmamiMetricRow[];
  emptyLabel: string;
  color?: string;
};

export function TopMetricsBarChart({
  data,
  emptyLabel,
  color = MAPNA_ACCENT,
}: TopMetricsBarChartProps) {
  const chartData = data.map((row) => ({
    name: truncateLabel(row.label),
    fullName: row.label,
    value: row.value,
  }));

  if (chartData.length === 0) {
    return <p className="mapna-widget__empty">{emptyLabel}</p>;
  }

  return (
    <div className="mapna-analytics__chart-wrap">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 4, right: 12, left: 4, bottom: 4 }}
        >
          <CartesianGrid stroke="rgba(0,0,0,0.06)" horizontal={false} />
          <XAxis
            type="number"
            tick={{ fill: MAPNA_MUTED, fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => (v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v))}
          />
          <YAxis
            type="category"
            dataKey="name"
            tick={{ fill: MAPNA_MUTED, fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            width={108}
          />
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const row = payload[0]?.payload as { fullName?: string; value?: number };
              return (
                <div className="mapna-analytics__tooltip">
                  <p className="mapna-analytics__tooltip-label">{row.fullName}</p>
                  <p className="mapna-analytics__tooltip-value">
                    {formatTooltipNumber(row.value)} views
                  </p>
                </div>
              );
            }}
          />
          <Bar dataKey="value" name="Views" fill={color} radius={[0, 4, 4, 0]} maxBarSize={22} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

type ReferrerShareChartProps = {
  data: UmamiMetricRow[];
};

export function ReferrerShareChart({ data }: ReferrerShareChartProps) {
  const chartData = data.map((row) => ({
    name: truncateLabel(row.label, 20),
    fullName: row.label,
    value: row.value,
  }));

  if (chartData.length === 0) {
    return <p className="mapna-widget__empty">No referrer data for this period.</p>;
  }

  return (
    <div className="mapna-analytics__chart-wrap">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={52}
            outerRadius={80}
            paddingAngle={2}
          >
            {chartData.map((entry, index) => (
              <Cell key={entry.fullName} fill={PIE_COLORS[index % PIE_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const row = payload[0]?.payload as { fullName?: string; value?: number };
              return (
                <div className="mapna-analytics__tooltip">
                  <p className="mapna-analytics__tooltip-label">{row.fullName}</p>
                  <p className="mapna-analytics__tooltip-value">
                    {formatTooltipNumber(row.value)} visits
                  </p>
                </div>
              );
            }}
          />
          <Legend
            layout="vertical"
            align="right"
            verticalAlign="middle"
            iconType="circle"
            formatter={(value) => <span className="mapna-analytics__legend-item">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

type EngagementChartProps = {
  stats: Pick<UmamiFullStats, "visits" | "bounces" | "pageviews">;
};

export function EngagementChart({ stats }: EngagementChartProps) {
  const engaged = Math.max(stats.visits - stats.bounces, 0);
  const chartData = [
    { name: "Engaged visits", value: engaged, color: MAPNA_DARK },
    { name: "Bounced", value: stats.bounces, color: MAPNA_ACCENT },
  ].filter((item) => item.value > 0);

  if (chartData.length === 0 || stats.visits === 0) {
    return <p className="mapna-widget__empty">No visit data for this period.</p>;
  }

  return (
    <div className="mapna-analytics__engagement">
      <div className="mapna-analytics__chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="38%"
              cy="50%"
              innerRadius={44}
              outerRadius={68}
              paddingAngle={3}
            >
              {chartData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
            <Legend
              layout="vertical"
              align="right"
              verticalAlign="middle"
              iconType="circle"
              formatter={(value) => <span className="mapna-analytics__legend-item">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <p className="mapna-analytics__chart-caption">
        {stats.pageviews.toLocaleString()} page views across {stats.visits.toLocaleString()} visits
      </p>
    </div>
  );
}
