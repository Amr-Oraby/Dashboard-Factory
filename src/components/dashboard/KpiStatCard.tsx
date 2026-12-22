import type { JSX, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export type KpiStatCardVariant = "default" | "featured";
export type KpiStatCardTone =
  | "primary"
  | "success"
  | "warning"
  | "info"
  | "destructive";

export interface KpiStatCardProps {
  label: string;
  value: ReactNode;
  icon: LucideIcon;
  hint?: string;
  variant?: KpiStatCardVariant;
  tone?: KpiStatCardTone;
  loading?: boolean;
  className?: string;
}

const TONE_STYLES: Record<KpiStatCardTone, string> = {
  primary: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  info: "bg-info/10 text-info",
  destructive: "bg-destructive/10 text-destructive",
};

/** Reusable bento KPI statistic card supporting featured gradient and semantic default tones. */
export function KpiStatCard({
  label,
  value,
  icon: Icon,
  hint,
  variant = "default",
  tone = "primary",
  loading = false,
  className,
}: KpiStatCardProps): JSX.Element {
  const isFeatured = variant === "featured";

  return (
    <div
      className={cn(
        "rounded-2xl border p-5 transition-colors",
        isFeatured
          ? "brand-gradient border-transparent text-white shadow-sm"
          : "border-border/80 bg-card text-card-foreground shadow-xs",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1 text-start">
          <p
            className={cn(
              "text-xs font-medium",
              isFeatured ? "text-white/80" : "text-muted-foreground"
            )}
          >
            {label}
          </p>

          {loading ? (
            <Skeleton
              className={cn(
                "mt-2 h-8 w-24",
                isFeatured ? "bg-white/20" : undefined
              )}
            />
          ) : (
            <div className="mt-1.5 text-2xl font-bold tracking-tight tabular-nums">
              {value}
            </div>
          )}

          {hint ? (
            loading ? (
              <Skeleton
                className={cn(
                  "mt-2 h-3.5 w-32",
                  isFeatured ? "bg-white/20" : undefined
                )}
              />
            ) : (
              <p
                className={cn(
                  "mt-1.5 text-xs",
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
            "inline-flex size-10 shrink-0 items-center justify-center rounded-xl",
            isFeatured ? "bg-white/15 text-white" : TONE_STYLES[tone]
          )}
          aria-hidden="true"
        >
          <Icon className="size-5" />
        </span>
      </div>
    </div>
  );
}
