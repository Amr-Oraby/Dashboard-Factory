import { useId, type JSX } from "react";
import {
  Area,
  AreaChart,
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

export interface GradientAreaChartProps {
  data: readonly ChartDatum[];
  series: readonly ChartSeriesConfig[];
  height?: number;
  showGrid?: boolean;
  showYAxis?: boolean;
  valueFormatter?: ChartValueFormatter;
  yAxisFormatter?: (value: number) => string;
  curveType?: "monotone" | "natural" | "linear";
}

export function GradientAreaChart({
  data,
  series,
  height = 280,
  showGrid = true,
  showYAxis = true,
  valueFormatter,
  yAxisFormatter,
  curveType = "monotone",
}: GradientAreaChartProps): JSX.Element {
  const uid = useId().replace(/:/g, "");
  const labelMap = Object.fromEntries(series.map((s) => [s.key, s.label]));

  return (
    <div style={{ height }} className="w-full min-w-0" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={[...data]}
          margin={{ top: 10, right: 10, left: showYAxis ? 0 : 10, bottom: 0 }}
        >
          <defs>
            {series.map((s) => {
              const color = resolveSeriesColor(s.tone, s.color);
              const opacity = s.fillOpacity ?? 0.24;
              return (
                <linearGradient
                  key={s.key}
                  id={`area-${uid}-${s.key}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor={color} stopOpacity={opacity} />
                  <stop offset="95%" stopColor={color} stopOpacity={0.01} />
                </linearGradient>
              );
            })}
          </defs>

          {showGrid ? (
            <CartesianGrid
              vertical={false}
              stroke="var(--border)"
              strokeDasharray="3 3"
            />
          ) : null}

          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            dy={8}
          />

          {showYAxis ? (
            <YAxis
              tickLine={false}
              axisLine={false}
              width={48}
              tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
              tickFormatter={
                yAxisFormatter ??
                ((v: number) => (v >= 1000 ? `${Math.round(v / 1000)}k` : `${v}`))
              }
            />
          ) : null}

          <Tooltip
            cursor={{ stroke: "var(--border)", strokeWidth: 1 }}
            content={
              <ChartTooltip
                labelMap={labelMap}
                valueFormatter={valueFormatter}
              />
            }
          />

          {series.map((s) => {
            const color = resolveSeriesColor(s.tone, s.color);
            return (
              <Area
                key={s.key}
                type={curveType}
                dataKey={s.key}
                stroke={color}
                strokeWidth={s.strokeWidth ?? 2.25}
                fill={`url(#area-${uid}-${s.key})`}
                fillOpacity={1}
                activeDot={{ r: 5, strokeWidth: 2, stroke: "var(--card)", fill: color }}
              />
            );
          })}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
