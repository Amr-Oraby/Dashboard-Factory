import type { JSX, ReactNode } from "react";
import { TrendingDown, TrendingUp, type LucideIcon } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export type KpiStatCardVariant = "default" | "featured";
export type KpiStatCardTone =
  | "primary"
  | "success"
  | "warning"
  | "info"
  | "destructive";
export type KpiStatCardTrendDirection = "up" | "down";

export interface KpiStatCardProps {
  label: string;
  value: ReactNode;
  icon: LucideIcon;
  hint?: string;
  trend?: string;
  trendDirection?: KpiStatCardTrendDirection;
  variant?: KpiStatCardVariant;
  tone?: KpiStatCardTone;
  loading?: boolean;
  className?: string;
}

const TONE_ICON_STYLES: Record<KpiStatCardTone, string> = {
  primary: "bg-primary/10 text-primary",
  success: "bg-success/10 text-emerald-700 dark:text-emerald-300",
  warning: "bg-warning/12 text-amber-800 dark:text-amber-300",
  info: "bg-info/10 text-sky-700 dark:text-sky-300",
  destructive: "bg-destructive/10 text-destructive",
};

/**
 * Clean, modern KPI statistic card.
 * Solid card surface, 1px soft border, 16px radius, very light shadow.
 * Color is intentionally restrained to the small icon container and trend indicator.
 */
export function KpiStatCard({
  label,
  value,
  icon: Icon,
  hint,
  trend,
  trendDirection = "up",
  tone = "primary",
  loading = false,
  className,
}: KpiStatCardProps): JSX.Element {
  const TrendIcon = trendDirection === "down" ? TrendingDown : TrendingUp;

  return (
    <div
      className={cn(
        "flex h-full flex-col justify-between rounded-2xl border border-border/80 bg-card p-5 text-card-foreground shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-shadow duration-200 hover:shadow-[0_4px_14px_-4px_rgba(15,23,42,0.08)] dark:shadow-[0_1px_2px_rgba(0,0,0,0.3)]",
        className,
      )}
    >
      {/* Top row: Label + Icon */}
      <div className="flex items-start justify-between gap-3">
        <p className="min-w-0 flex-1 text-start text-xs font-medium text-muted-foreground">
          {label}
        </p>

        <span
          className={cn(
            "inline-flex size-9 shrink-0 items-center justify-center rounded-xl",
            TONE_ICON_STYLES[tone],
          )}
          aria-hidden="true"
        >
          <Icon className="size-4" />
        </span>
      </div>

      {/* Main numeral */}
      {loading ? (
        <Skeleton className="mt-3 h-8 w-28 rounded-lg" />
      ) : (
        <p className="font-display mt-3 text-start text-2xl font-bold leading-none tracking-tight tabular-nums text-foreground sm:text-[1.75rem]">
          {value}
        </p>
      )}

      {/* Subtle muted description + trend indicator (no divider) */}
      {hint || trend ? (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          {loading ? (
            <Skeleton className="h-3.5 w-32 rounded-md" />
          ) : (
            <>
              {hint ? (
                <p className="min-w-0 flex-1 truncate text-start text-xs text-muted-foreground">
                  {hint}
                </p>
              ) : (
                <span />
              )}

              {trend ? (
                <span
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums",
                    trendDirection === "down"
                      ? "bg-destructive/10 text-destructive"
                      : "bg-success/10 text-emerald-700 dark:text-emerald-300",
                  )}
                >
                  <TrendIcon className="size-3 shrink-0" aria-hidden="true" />
                  <span dir="ltr">{trend}</span>
                </span>
              ) : null}
            </>
          )}
        </div>
      ) : null}
    </div>
  );
}
