import type { JSX, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const stampBadgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap transition-colors",
  {
    variants: {
      tone: {
        primary: "border-primary/20 bg-primary/10 text-primary",
        success: "border-success/25 bg-success/10 text-emerald-700 dark:text-emerald-300",
        warning: "border-warning/25 bg-warning/12 text-amber-800 dark:text-amber-300",
        info: "border-info/25 bg-info/10 text-sky-700 dark:text-sky-300",
        destructive: "border-destructive/25 bg-destructive/10 text-destructive",
        neutral: "border-border/80 bg-muted/60 text-muted-foreground",
      },
    },
    defaultVariants: {
      tone: "neutral",
    },
  },
);

export interface StampBadgeProps
  extends VariantProps<typeof stampBadgeVariants> {
  icon: LucideIcon;
  children: ReactNode;
  className?: string;
}

/**
 * Accessible status badge that always pairs an icon with text
 * so meaning is never conveyed by color alone.
 */
export function StampBadge({
  icon: Icon,
  tone,
  children,
  className,
}: StampBadgeProps): JSX.Element {
  return (
    <span className={cn(stampBadgeVariants({ tone }), className)}>
      <Icon className="size-3 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </span>
  );
}
