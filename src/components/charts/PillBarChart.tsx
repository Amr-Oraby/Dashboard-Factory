import type { JSX } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartTooltip } from "./ChartTooltip";
import {
  resolveSeriesColor,
  type ChartDatum,
  type ChartSeriesConfig,
  type ChartValueFormatter,
} from "./types";

export interface PillBarChartProps {
  data: readonly ChartDatum[];
  series: readonly ChartSeriesConfig[];
  height?: number;
  barSize?: number;
  showGrid?: boolean;
  showYAxis?: boolean;
  valueFormatter?: ChartValueFormatter;
}

export function PillBarChart({
  data,
  series,
  height = 240,
  barSize = 14,
  showGrid = true,
  showYAxis = false,
  valueFormatter,
}: PillBarChartProps): JSX.Element {
  const labelMap = Object.fromEntries(series.map((s) => [s.key, s.label]));

  return (
    <div style={{ height }} className="w-full min-w-0" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={[...data]}
          margin={{ top: 8, right: 6, left: showYAxis ? 0 : 6, bottom: 0 }}
          barGap={6}
        >
          {showGrid ? (
            <CartesianGrid
              vertical={false}
              stroke="var(--border)"
              strokeDasharray="3 3"
            />
          ) : null}

          <XAxis
            dataKey="label"
            interval={0}
            tickLine={false}
            axisLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
            dy={6}
          />

          {showYAxis ? (
            <YAxis
              tickLine={false}
              axisLine={false}
              width={40}
              tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
            />
          ) : null}

          <Tooltip
            cursor={{ fill: "var(--muted)", opacity: 0.4, radius: 10 }}
            content={
              <ChartTooltip
                labelMap={labelMap}
                valueFormatter={valueFormatter}
              />
            }
          />

          {series.map((s) => (
            <Bar
              key={s.key}
              dataKey={s.key}
              fill={resolveSeriesColor(s.tone, s.color)}
              barSize={barSize}
              radius={[999, 999, 999, 999]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
