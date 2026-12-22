import type { JSX } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { ChartTooltip } from "./ChartTooltip";
import {
  resolveSeriesColor,
  type ChartValueFormatter,
  type PieChartDatum,
} from "./types";

export interface DonutChartProps {
  data: readonly PieChartDatum[];
  height?: number;
  innerRadius?: number | string;
  outerRadius?: number | string;
  centerValue?: string;
  centerLabel?: string;
  valueFormatter?: ChartValueFormatter;
  showLegendList?: boolean;
}

export function DonutChart({
  data,
  height = 220,
  innerRadius = "64%",
  outerRadius = "88%",
  centerValue,
  centerLabel,
  valueFormatter,
  showLegendList = true,
}: DonutChartProps): JSX.Element {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="flex flex-col gap-4">
      <div style={{ height }} className="relative w-full min-w-0" dir="ltr">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={[...data]}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={innerRadius}
              outerRadius={outerRadius}
              paddingAngle={3}
              cornerRadius={6}
              stroke="none"
            >
              {data.map((entry, idx) => (
                <Cell
                  key={`${entry.name}-${idx}`}
                  fill={resolveSeriesColor(entry.tone, entry.color)}
                />
              ))}
            </Pie>
            <Tooltip
              content={<ChartTooltip valueFormatter={valueFormatter} />}
            />
          </PieChart>
        </ResponsiveContainer>

        {centerValue || centerLabel ? (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            {centerValue ? (
              <span className="text-2xl font-bold tracking-tight text-foreground tabular-nums">
                <span dir="ltr">{centerValue}</span>
              </span>
            ) : null}
            {centerLabel ? (
              <span className="mt-0.5 text-[11px] font-medium text-muted-foreground">
                {centerLabel}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>

      {showLegendList ? (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {data.map((entry, idx) => {
            const pct = total > 0 ? Math.round((entry.value / total) * 100) : 0;
            const color = resolveSeriesColor(entry.tone, entry.color);
            return (
              <div
                key={`${entry.name}-${idx}`}
                className="flex items-center justify-between gap-2 rounded-lg bg-muted/35 px-2.5 py-1.5 text-xs"
              >
                <span className="inline-flex min-w-0 items-center gap-2">
                  <span
                    className="size-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: color }}
                    aria-hidden="true"
                  />
                  <span className="truncate font-medium text-foreground">
                    {entry.name}
                  </span>
                </span>
                <span className="shrink-0 font-semibold text-muted-foreground tabular-nums">
                  <span dir="ltr">{pct}%</span>
                </span>
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
