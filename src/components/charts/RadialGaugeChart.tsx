import type { JSX } from "react";
import {
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { ChartTooltip } from "./ChartTooltip";
import { resolveSeriesColor, type ChartTone } from "./types";

export interface RadialGaugeItem {
  name: string;
  value: number;
  tone?: ChartTone;
  color?: string;
}

export interface RadialGaugeChartProps {
  data: readonly RadialGaugeItem[];
  height?: number;
  centerValue?: string;
  centerLabel?: string;
  unit?: string;
}

export function RadialGaugeChart({
  data,
  height = 230,
  centerValue,
  centerLabel,
  unit = "%",
}: RadialGaugeChartProps): JSX.Element {
  const chartData = data.map((item) => ({
    name: item.name,
    value: Math.min(100, Math.max(0, item.value)),
    fill: resolveSeriesColor(item.tone, item.color),
  }));

  return (
    <div className="flex flex-col gap-3">
      <div style={{ height }} className="relative w-full min-w-0" dir="ltr">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            cx="50%"
            cy="50%"
            innerRadius="34%"
            outerRadius="92%"
            barSize={10}
            data={[...chartData]}
            startAngle={90}
            endAngle={-270}
          >
            <PolarAngleAxis
              type="number"
              domain={[0, 100]}
              angleAxisId={0}
              tick={false}
            />
            <RadialBar
              background={{ fill: "var(--muted)" }}
              dataKey="value"
              cornerRadius={999}
            />
            <Tooltip
              content={
                <ChartTooltip
                  valueFormatter={(v) => `${v}${unit}`}
                />
              }
            />
          </RadialBarChart>
        </ResponsiveContainer>

        {centerValue || centerLabel ? (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            {centerValue ? (
              <span className="text-xl font-bold tracking-tight text-foreground tabular-nums">
                <span dir="ltr">{centerValue}</span>
              </span>
            ) : null}
            {centerLabel ? (
              <span className="text-[11px] font-medium text-muted-foreground">
                {centerLabel}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="space-y-2">
        {data.map((item) => {
          const color = resolveSeriesColor(item.tone, item.color);
          return (
            <div
              key={item.name}
              className="flex items-center justify-between gap-2 text-xs"
            >
              <span className="inline-flex min-w-0 items-center gap-2 text-muted-foreground">
                <span
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: color }}
                  aria-hidden="true"
                />
                <span className="truncate">{item.name}</span>
              </span>
              <span className="shrink-0 font-semibold text-foreground tabular-nums">
                <span dir="ltr">
                  {item.value}
                  {unit}
                </span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
