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

export interface StackedBarChartProps {
  data: readonly ChartDatum[];
  series: readonly ChartSeriesConfig[];
  height?: number;
  barSize?: number;
  showYAxis?: boolean;
  valueFormatter?: ChartValueFormatter;
}

export function StackedBarChart({
  data,
  series,
  height = 240,
  barSize = 24,
  showYAxis = true,
  valueFormatter,
}: StackedBarChartProps): JSX.Element {
  const labelMap = Object.fromEntries(series.map((s) => [s.key, s.label]));

  return (
    <div style={{ height }} className="w-full min-w-0" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={[...data]}
          margin={{ top: 8, right: 8, left: showYAxis ? 0 : 8, bottom: 0 }}
        >
          <CartesianGrid
            vertical={false}
            stroke="var(--border)"
            strokeDasharray="3 3"
          />
          <XAxis
            dataKey="label"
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
            cursor={{ fill: "var(--muted)", opacity: 0.4, radius: 8 }}
            content={
              <ChartTooltip
                labelMap={labelMap}
                valueFormatter={valueFormatter}
              />
            }
          />
          {series.map((s, idx) => {
            const isTop = idx === series.length - 1;
            const isBottom = idx === 0;
            const radius: [number, number, number, number] = isTop
              ? [6, 6, 0, 0]
              : isBottom
                ? [0, 0, 4, 4]
                : [0, 0, 0, 0];

            return (
              <Bar
                key={s.key}
                dataKey={s.key}
                stackId="stack"
                fill={resolveSeriesColor(s.tone, s.color)}
                barSize={barSize}
                radius={radius}
              />
            );
          })}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
