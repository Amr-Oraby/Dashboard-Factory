import type { JSX, ReactNode } from "react";
import { AlertCircle, Inbox, RefreshCw, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

/** Clean modern empty state card with centered icon container and optional action slot. */
export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
  className,
}: EmptyStateProps): JSX.Element {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-2xl border border-border/80 bg-card px-6 py-12 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)]",
        className,
      )}
    >
      <span className="flex size-11 items-center justify-center rounded-xl bg-muted/60 text-muted-foreground">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div className="max-w-sm space-y-1">
        <h3 className="font-display text-base font-bold text-foreground">
          {title}
        </h3>
        {description ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="pt-1">{action}</div> : null}
    </div>
  );
}

export interface ErrorStateProps {
  title: string;
  description?: string;
  retryLabel?: string;
  onRetry?: () => void;
  className?: string;
}

/** Clean modern error state card with clear recovery button. */
export function ErrorState({
  title,
  description,
  retryLabel = "Retry",
  onRetry,
  className,
}: ErrorStateProps): JSX.Element {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-2xl border border-destructive/25 bg-card px-6 py-12 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)]",
        className,
      )}
    >
      <span className="flex size-11 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
        <AlertCircle className="size-5" aria-hidden="true" />
      </span>
      <div className="max-w-sm space-y-1">
        <h3 className="font-display text-base font-bold text-foreground">
          {title}
        </h3>
        {description ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {onRetry ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={onRetry}
          className="mt-1 h-9 gap-1.5 rounded-xl border-destructive/30 text-xs font-semibold text-destructive hover:bg-destructive/10 hover:text-destructive"
        >
          <RefreshCw className="size-3.5" aria-hidden="true" />
          <span>{retryLabel}</span>
        </Button>
      ) : null}
    </div>
  );
}

export interface TicketSkeletonProps {
  rows?: number;
  className?: string;
}

/** Clean loading skeleton mirroring a modern dashboard card. */
export function TicketSkeleton({
  rows = 3,
  className,
}: TicketSkeletonProps): JSX.Element {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className={cn(
        "rounded-2xl border border-border/80 bg-card p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 space-y-2">
          <Skeleton className="h-3 w-24 rounded-md" />
          <Skeleton className="h-7 w-36 rounded-lg" />
        </div>
        <Skeleton className="size-9 rounded-xl" />
      </div>
      <div className="mt-5 space-y-2">
        {Array.from({ length: rows }).map((_, idx) => (
          <Skeleton
            key={idx}
            className="h-3 rounded-md"
            style={{ width: `${90 - idx * 14}%` }}
          />
        ))}
      </div>
    </div>
  );
}
