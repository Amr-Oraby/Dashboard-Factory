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

const TONE_STYLES: Record<KpiStatCardTone, string> = {
  primary: "bg-primary/10 text-primary ring-primary/15",
  success: "bg-success/10 text-success ring-success/15",
  warning: "bg-warning/10 text-warning ring-warning/15",
  info: "bg-info/10 text-info ring-info/15",
  destructive: "bg-destructive/10 text-destructive ring-destructive/15",
};

/** Reusable bento KPI statistic card supporting featured gradient and semantic default tones. */
export function KpiStatCard({
  label,
  value,
  icon: Icon,
  hint,
  trend,
  trendDirection = "up",
  variant = "default",
  tone = "primary",
  loading = false,
  className,
}: KpiStatCardProps): JSX.Element {
  const isFeatured = variant === "featured";
  const TrendIcon = trendDirection === "down" ? TrendingDown : TrendingUp;

  return (
    <div
      className={cn(
        "apple-card-hover relative overflow-hidden rounded-2xl p-5",
        isFeatured
          ? "brand-gradient border border-white/15 text-white shadow-sm"
          : "apple-card text-card-foreground",
        className
      )}
    >
      {isFeatured ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
        />
      ) : null}

      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1 text-start">
          <p
            className={cn(
              "text-xs font-medium tracking-tight",
              isFeatured ? "text-white/80" : "text-muted-foreground"
            )}
          >
            {label}
          </p>

          {loading ? (
            <Skeleton
              className={cn(
                "mt-2.5 h-8 w-28 rounded-lg",
                isFeatured ? "bg-white/20" : undefined
              )}
            />
          ) : (
            <div className="mt-2 flex flex-wrap items-baseline gap-2">
              <span className="text-2xl font-semibold tracking-tight tabular-nums leading-none sm:text-[1.75rem]">
                {value}
              </span>
              {trend ? (
                <span
                  className={cn(
                    "inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-medium tabular-nums",
                    isFeatured
                      ? "bg-white/18 text-white"
                      : trendDirection === "down"
                        ? "bg-destructive/12 text-destructive"
                        : "bg-success/12 text-success"
                  )}
                >
                  <TrendIcon className="size-3 shrink-0" aria-hidden="true" />
                  <span>{trend}</span>
                </span>
              ) : null}
            </div>
          )}

          {hint ? (
            loading ? (
              <Skeleton
                className={cn(
                  "mt-2.5 h-3.5 w-32 rounded-md",
                  isFeatured ? "bg-white/20" : undefined
                )}
              />
            ) : (
              <p
                className={cn(
                  "mt-2 text-xs leading-snug",
                  isFeatured ? "text-white/75" : "text-muted-foreground"
                )}
              >
                {hint}
              </p>
            )
          ) : null}
        </div>

        <span
          className={cn(
            "inline-flex size-10 shrink-0 items-center justify-center rounded-xl ring-1",
            isFeatured
              ? "bg-white/16 text-white ring-white/20"
              : TONE_STYLES[tone]
          )}
          aria-hidden="true"
        >
          <Icon className="size-5" />
        </span>
      </div>
    </div>
  );
}
