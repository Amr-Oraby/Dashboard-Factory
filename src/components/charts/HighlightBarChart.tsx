import type { JSX } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartTooltip } from "./ChartTooltip";
import {
  resolveSeriesColor,
  type ChartDatum,
  type ChartTone,
  type ChartValueFormatter,
} from "./types";

export interface HighlightBarChartProps {
  data: readonly ChartDatum[];
  dataKey: string;
  seriesLabel: string;
  height?: number;
  barSize?: number;
  highlightIndex?: number;
  tone?: ChartTone;
  targetValue?: number;
  targetLabel?: string;
  valueFormatter?: ChartValueFormatter;
  yAxisFormatter?: (value: number) => string;
}

export function HighlightBarChart({
  data,
  dataKey,
  seriesLabel,
  height = 240,
  barSize = 22,
  highlightIndex,
  tone = "primary",
  targetValue,
  targetLabel,
  valueFormatter,
  yAxisFormatter,
}: HighlightBarChartProps): JSX.Element {
  const accentColor = resolveSeriesColor(tone);
  const resolvedHighlightIndex =
    highlightIndex ??
    data.reduce(
      (bestIdx, item, idx) =>
        Number(item[dataKey] ?? 0) > Number(data[bestIdx]?.[dataKey] ?? 0)
          ? idx
          : bestIdx,
      0
    );

  return (
    <div style={{ height }} className="w-full min-w-0" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={[...data]}
          margin={{ top: 14, right: 12, left: 0, bottom: 0 }}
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
          <YAxis
            tickLine={false}
            axisLine={false}
            width={44}
            tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
            tickFormatter={
              yAxisFormatter ??
              ((v: number) => (v >= 1000 ? `${Math.round(v / 1000)}k` : `${v}`))
            }
          />
          <Tooltip
            cursor={{ fill: "var(--muted)", opacity: 0.35, radius: 8 }}
            content={
              <ChartTooltip
                labelMap={{ [dataKey]: seriesLabel }}
                valueFormatter={valueFormatter}
              />
            }
          />
          {targetValue !== undefined ? (
            <ReferenceLine
              y={targetValue}
              stroke="var(--muted-foreground)"
              strokeDasharray="4 4"
              strokeWidth={1.25}
              label={
                targetLabel
                  ? {
                      value: targetLabel,
                      position: "insideTopRight",
                      fill: "var(--muted-foreground)",
                      fontSize: 10,
                      fontWeight: 600,
                    }
                  : undefined
              }
            />
          ) : null}
          <Bar dataKey={dataKey} barSize={barSize} radius={[8, 8, 8, 8]}>
            {data.map((item, idx) => (
              <Cell
                key={`${item.label}-${idx}`}
                fill={
                  idx === resolvedHighlightIndex
                    ? accentColor
                    : "var(--muted)"
                }
                opacity={idx === resolvedHighlightIndex ? 1 : 0.9}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
