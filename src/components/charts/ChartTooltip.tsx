import type { JSX } from "react";
import type { ChartTooltipEntry, ChartValueFormatter } from "./types";

export interface ChartTooltipProps {
  active?: boolean;
  label?: string | number;
  payload?: readonly ChartTooltipEntry[];
  labelMap?: Record<string, string>;
  valueFormatter?: ChartValueFormatter;
  unit?: string;
}

/** Clean modern chart tooltip matching the dashboard's card surface and typography tokens. */
export function ChartTooltip({
  active,
  label,
  payload,
  labelMap,
  valueFormatter,
  unit,
}: ChartTooltipProps): JSX.Element | null {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  return (
    <div className="min-w-[160px] rounded-xl border border-border/80 bg-popover px-3.5 py-2.5 text-start shadow-md">
      {label !== undefined && label !== "" ? (
        <p className="mb-1.5 border-b border-border/60 pb-1.5 text-xs font-semibold text-foreground">
          {label}
        </p>
      ) : null}
      <div className="space-y-1.5">
        {payload.map((entry, idx) => {
          const key = String(entry.dataKey ?? entry.name ?? idx);
          const displayLabel = labelMap?.[key] ?? entry.name ?? key;
          const numericValue = Number(entry.value ?? 0);
          const formatted = valueFormatter
            ? valueFormatter(numericValue, key)
            : `${numericValue.toLocaleString()}${unit ? ` ${unit}` : ""}`;

          return (
            <div
              key={`${key}-${idx}`}
              className="flex items-center justify-between gap-4 text-xs"
            >
              <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                <span
                  className="size-2 shrink-0 rounded-full"
                  style={{ backgroundColor: entry.color ?? "var(--chart-1)" }}
                  aria-hidden="true"
                />
                <span>{displayLabel}</span>
              </span>
              <span className="font-mono-id font-semibold text-foreground tabular-nums">
                <span dir="ltr">{formatted}</span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
