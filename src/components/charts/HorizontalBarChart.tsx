import type { JSX } from "react";
import { resolveSeriesColor, type ChartTone } from "./types";

export interface HorizontalBarItem {
  label: string;
  value: number;
  displayValue?: string;
  tone?: ChartTone;
  color?: string;
}

export interface HorizontalBarChartProps {
  data: readonly HorizontalBarItem[];
  max?: number;
  showTrack?: boolean;
  heightClass?: string;
}

export function HorizontalBarChart({
  data,
  max,
  showTrack = true,
  heightClass = "h-3",
}: HorizontalBarChartProps): JSX.Element {
  const computedMax =
    max ?? Math.max(...data.map((item) => item.value), 1);

  return (
    <div className="space-y-3.5">
      {data.map((item, idx) => {
        const pct = Math.min(100, Math.max(4, (item.value / computedMax) * 100));
        const fill = resolveSeriesColor(item.tone, item.color);

        return (
          <div key={`${item.label}-${idx}`} className="space-y-1.5 text-start">
            <div className="flex items-center justify-between gap-3 text-xs">
              <span className="truncate font-medium text-foreground">
                {item.label}
              </span>
              <span className="shrink-0 font-semibold text-muted-foreground tabular-nums">
                <span dir="ltr">
                  {item.displayValue ?? item.value.toLocaleString()}
                </span>
              </span>
            </div>
            <div
              className={`w-full overflow-hidden rounded-full ${heightClass} ${
                showTrack ? "bg-muted/65" : "bg-transparent"
              }`}
            >
              <div
                className="h-full rounded-full transition-all duration-500 ease-out"
                style={{ width: `${pct}%`, backgroundColor: fill }}
                role="progressbar"
                aria-valuenow={item.value}
                aria-valuemin={0}
                aria-valuemax={computedMax}
                aria-label={item.label}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
