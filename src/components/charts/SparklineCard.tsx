import { useId, type JSX } from "react";
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { resolveSeriesColor, type ChartTone } from "./types";

export interface SparklinePoint {
  label: string;
  value: number;
}

export interface SparklineCardProps {
  title: string;
  value: string;
  delta?: string;
  trendDirection?: "up" | "down";
  subtitle?: string;
  icon?: LucideIcon;
  tone?: ChartTone;
  data: readonly SparklinePoint[];
  valueFormatter?: (value: number) => string;
  className?: string;
}

export function SparklineCard({
  title,
  value,
  delta,
  trendDirection = "up",
  subtitle,
  icon: Icon,
  tone = "primary",
  data,
  valueFormatter,
  className,
}: SparklineCardProps): JSX.Element {
  const uid = useId().replace(/:/g, "");
  const color = resolveSeriesColor(tone);
  const isUp = trendDirection === "up";
  const TrendIcon = isUp ? ArrowUpRight : ArrowDownRight;

  return (
    <Card
      className={cn(
        "apple-card apple-card-hover overflow-hidden rounded-2xl",
        className
      )}
    >
      <CardContent className="flex h-full flex-col justify-between gap-3 p-5">
        <div className="flex items-start justify-between gap-2 text-start">
          <div className="min-w-0 space-y-1">
            <p className="truncate text-xs font-medium text-muted-foreground">
              {title}
            </p>
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="text-2xl font-bold tracking-tight text-foreground tabular-nums">
                <span dir="ltr">{value}</span>
              </span>
              {delta ? (
                <span
                  className={cn(
                    "inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums",
                    isUp
                      ? "bg-success/12 text-success"
                      : "bg-destructive/12 text-destructive"
                  )}
                >
                  <TrendIcon className="size-3" aria-hidden="true" />
                  <span dir="ltr">{delta}</span>
                </span>
              ) : null}
            </div>
            {subtitle ? (
              <p className="text-[11px] text-muted-foreground">{subtitle}</p>
            ) : null}
          </div>

          {Icon ? (
            <span
              className="flex size-9 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor: `color-mix(in oklab, ${color} 14%, transparent)`,
                color,
              }}
            >
              <Icon className="size-4" aria-hidden="true" />
            </span>
          ) : null}
        </div>

        <div className="h-[72px] w-full min-w-0" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={[...data]}
              margin={{ top: 4, right: 2, left: 2, bottom: 0 }}
            >
              <defs>
                <linearGradient id={`spark-${uid}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity={0.28} />
                  <stop offset="100%" stopColor={color} stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <Tooltip
                cursor={{ stroke: "var(--border)", strokeWidth: 1 }}
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const point = payload[0]?.payload as SparklinePoint | undefined;
                  const numeric = Number(payload[0]?.value ?? 0);
                  return (
                    <div className="apple-card rounded-lg border border-border/80 bg-popover px-2.5 py-1.5 text-[11px] shadow-md">
                      {point?.label ? (
                        <span className="me-1.5 text-muted-foreground">
                          {point.label}
                        </span>
                      ) : null}
                      <span className="font-semibold text-foreground tabular-nums">
                        <span dir="ltr">
                          {valueFormatter
                            ? valueFormatter(numeric)
                            : numeric.toLocaleString()}
                        </span>
                      </span>
                    </div>
                  );
                }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke={color}
                strokeWidth={2}
                fill={`url(#spark-${uid})`}
                activeDot={{ r: 3.5, strokeWidth: 0, fill: color }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
