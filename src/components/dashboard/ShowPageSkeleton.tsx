import type { JSX } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export interface ShowPageSkeletonProps {
  className?: string;
}

/** Reusable bento skeleton loader for entity detail (/feature/show/:id) pages. */
export function ShowPageSkeleton({
  className,
}: ShowPageSkeletonProps): JSX.Element {
  return (
    <div className={cn("space-y-6", className)} aria-busy="true">
      {/* Header skeleton */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Skeleton className="size-10 shrink-0 rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-32" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-9 w-24 rounded-lg" />
          <Skeleton className="h-9 w-24 rounded-lg" />
        </div>
      </div>

      {/* 4-card KPI strip skeleton */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={`kpi-skeleton-${idx}`}
            className="rounded-2xl border border-border/80 bg-card p-5 shadow-xs"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3.5 w-20" />
                <Skeleton className="h-7 w-28" />
              </div>
              <Skeleton className="size-10 shrink-0 rounded-xl" />
            </div>
          </div>
        ))}
      </div>

      {/* 2-column detail cards skeleton */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {Array.from({ length: 2 }).map((_, cardIdx) => (
          <div
            key={`detail-card-skeleton-${cardIdx}`}
            className="rounded-2xl border border-border/80 bg-card p-6 shadow-xs"
          >
            <Skeleton className="mb-4 h-5 w-36" />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {Array.from({ length: 4 }).map((__, tileIdx) => (
                <div
                  key={`tile-skeleton-${cardIdx}-${tileIdx}`}
                  className="flex items-start gap-3 rounded-xl border border-border/60 bg-muted/20 p-3.5"
                >
                  <Skeleton className="size-9 shrink-0 rounded-lg" />
                  <div className="flex-1 space-y-1.5">
                    <Skeleton className="h-3 w-16" />
                    <Skeleton className="h-4 w-28" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
