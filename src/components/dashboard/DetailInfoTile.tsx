import type { JSX, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type DetailInfoTileTone = "primary" | "accent" | "muted";

export interface DetailInfoTileProps {
  icon: LucideIcon;
  label: string;
  value: ReactNode;
  ltr?: boolean;
  tone?: DetailInfoTileTone;
  className?: string;
}

const TONE_STYLES: Record<DetailInfoTileTone, string> = {
  primary: "bg-primary/10 text-primary",
  accent: "bg-accent text-accent-foreground",
  muted: "bg-muted text-muted-foreground",
};

/** Reusable icon + label + value info tile for entity detail / Show pages. */
export function DetailInfoTile({
  icon: Icon,
  label,
  value,
  ltr = false,
  tone = "primary",
  className,
}: DetailInfoTileProps): JSX.Element {
  const isEmpty = value === null || value === undefined || value === "";
  const resolvedValue = isEmpty ? "—" : value;

  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-xl border border-border/60 bg-muted/20 p-3.5 text-start",
        className
      )}
    >
      <span
        className={cn(
          "inline-flex size-9 shrink-0 items-center justify-center rounded-lg",
          TONE_STYLES[tone]
        )}
        aria-hidden="true"
      >
        <Icon className="size-4" />
      </span>

      <div className="min-w-0 flex-1 text-start">
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <div className="mt-0.5 break-words text-sm font-medium text-foreground text-start">
          {ltr && !isEmpty ? (
            <span dir="ltr">{resolvedValue}</span>
          ) : (
            resolvedValue
          )}
        </div>
      </div>
    </div>
  );
}
