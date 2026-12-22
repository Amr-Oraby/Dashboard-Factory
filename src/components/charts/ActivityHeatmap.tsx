import type { JSX } from "react";
import { resolveSeriesColor, type ChartTone } from "./types";

export interface ActivityHeatmapProps {
  rows: readonly string[];
  columns: readonly string[];
  values: readonly (readonly number[])[];
  tone?: ChartTone;
  unit?: string;
  lowLabel?: string;
  highLabel?: string;
}

export function ActivityHeatmap({
  rows,
  columns,
  values,
  tone = "primary",
  unit = "",
  lowLabel = "Low",
  highLabel = "High",
}: ActivityHeatmapProps): JSX.Element {
  const color = resolveSeriesColor(tone);
  const flat = values.flat();
  const maxVal = Math.max(...flat, 1);

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto pb-1">
        <div className="min-w-[340px] space-y-1.5">
          {/* Column headers */}
          <div
            className="grid items-center gap-1.5"
            style={{
              gridTemplateColumns: `3.5rem repeat(${columns.length}, minmax(0, 1fr))`,
            }}
          >
            <span />
            {columns.map((col) => (
              <span
                key={col}
                className="truncate text-center text-[10px] font-medium text-muted-foreground tabular-nums"
              >
                <span dir="ltr">{col}</span>
              </span>
            ))}
          </div>

          {/* Matrix rows */}
          {rows.map((rowLabel, rowIdx) => (
            <div
              key={rowLabel}
              className="grid items-center gap-1.5"
              style={{
                gridTemplateColumns: `3.5rem repeat(${columns.length}, minmax(0, 1fr))`,
              }}
            >
              <span className="truncate text-start text-[11px] font-medium text-muted-foreground">
                {rowLabel}
              </span>
              {columns.map((colLabel, colIdx) => {
                const value = values[rowIdx]?.[colIdx] ?? 0;
                const intensity = value / maxVal;
                const opacity =
                  value <= 0 ? 0.08 : Math.min(1, 0.16 + intensity * 0.84);

                return (
                  <div
                    key={`${rowLabel}-${colLabel}`}
                    title={`${rowLabel} · ${colLabel}: ${value}${unit ? ` ${unit}` : ""}`}
                    className="h-7 rounded-md transition-transform duration-150 hover:scale-105"
                    style={{
                      backgroundColor: color,
                      opacity,
                    }}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Compact legend scale */}
      <div className="flex items-center justify-end gap-2 text-[10px] text-muted-foreground">
        <span>{lowLabel}</span>
        <div className="flex items-center gap-1" aria-hidden="true">
          {[0.14, 0.34, 0.56, 0.78, 1].map((op) => (
            <span
              key={op}
              className="size-3 rounded-sm"
              style={{ backgroundColor: color, opacity: op }}
            />
          ))}
        </div>
        <span>{highLabel}</span>
      </div>
    </div>
  );
}
