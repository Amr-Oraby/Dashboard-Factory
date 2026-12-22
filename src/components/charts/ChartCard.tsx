import type { JSX, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export interface ChartLegendItem {
  label: string;
  color: string;
  value?: string;
}

export interface ChartCardProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  badge?: ReactNode;
  action?: ReactNode;
  legend?: readonly ChartLegendItem[];
  footer?: ReactNode;
  isLoading?: boolean;
  isEmpty?: boolean;
  emptyMessage?: string;
  skeletonHeightClass?: string;
  className?: string;
  contentClassName?: string;
  children: ReactNode;
}

export function ChartCard({
  title,
  description,
  icon: Icon,
  badge,
  action,
  legend,
  footer,
  isLoading = false,
  isEmpty = false,
  emptyMessage = "—",
  skeletonHeightClass = "h-[240px]",
  className,
  contentClassName,
  children,
}: ChartCardProps): JSX.Element {
  return (
    <Card
      className={cn(
        "apple-card flex h-full min-w-0 flex-col rounded-2xl",
        className
      )}
    >
      <CardHeader className="flex flex-col gap-3 pb-3 text-start sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle className="flex items-center gap-2 text-base font-semibold tracking-tight">
              {Icon ? (
                <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-3.5" aria-hidden="true" />
                </span>
              ) : null}
              <span className="truncate">{title}</span>
            </CardTitle>
            {badge}
          </div>
          {description ? (
            <CardDescription className="text-xs leading-relaxed">
              {description}
            </CardDescription>
          ) : null}
        </div>

        {action ? <div className="shrink-0">{action}</div> : null}
      </CardHeader>

      {legend && legend.length > 0 && !isLoading && !isEmpty ? (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-6 pb-2 text-xs">
          {legend.map((item) => (
            <div
              key={item.label}
              className="inline-flex items-center gap-1.5 text-muted-foreground"
            >
              <span
                className="size-2 shrink-0 rounded-full"
                style={{ backgroundColor: item.color }}
                aria-hidden="true"
              />
              <span>{item.label}</span>
              {item.value ? (
                <span className="font-semibold text-foreground tabular-nums">
                  {item.value}
                </span>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}

      <CardContent
        className={cn(
          "flex flex-1 flex-col justify-between min-w-0 pt-2",
          contentClassName
        )}
      >
        {isLoading ? (
          <Skeleton className={cn("w-full rounded-xl", skeletonHeightClass)} />
        ) : isEmpty ? (
          <div
            className={cn(
              "flex w-full items-center justify-center rounded-xl border border-dashed border-border/80 bg-muted/20 px-4 text-xs text-muted-foreground",
              skeletonHeightClass
            )}
          >
            {emptyMessage}
          </div>
        ) : (
          <div className="min-w-0 flex-1">{children}</div>
        )}

        {footer ? (
          <div className="mt-4 border-t border-border/60 pt-3">{footer}</div>
        ) : null}
      </CardContent>
    </Card>
  );
}
