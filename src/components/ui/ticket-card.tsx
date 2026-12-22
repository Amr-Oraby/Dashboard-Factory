import type { CSSProperties, JSX, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface TicketCardProps {
  children: ReactNode;
  footer?: ReactNode;
  /** Surface styling applied to the masked ticket body (defaults to `bg-card`). */
  surfaceClassName?: string;
  /** Optional thin accent rail rendered along the top edge of the ticket. */
  topRailClassName?: string;
  /** Divider color class (defaults to `border-border`). */
  dividerClassName?: string;
  /** Footer background class (defaults to `bg-muted/25`). */
  footerClassName?: string;
  /** Notch radius in pixels (default 10). */
  notchSize?: number;
  /** Footer stub height in pixels (default 46). */
  stubHeight?: number;
  className?: string;
  bodyClassName?: string;
  contentClassName?: string;
}

/**
 * Reusable ticket card with true CSS-masked side notches.
 * Shadow lives on the outer `.ticket` wrapper via `filter: drop-shadow`
 * so the mask never clips the shadow around the cutouts.
 */
export function TicketCard({
  children,
  footer,
  surfaceClassName,
  topRailClassName,
  dividerClassName,
  footerClassName,
  notchSize = 10,
  stubHeight = 46,
  className,
  bodyClassName,
  contentClassName,
}: TicketCardProps): JSX.Element {
  const hasFooter = footer !== undefined && footer !== null;

  const style = hasFooter
    ? ({
        "--notch": `${notchSize}px`,
        "--stub": `${stubHeight}px`,
      } as CSSProperties)
    : undefined;

  return (
    <div className={cn("ticket h-full transition-transform duration-200 hover:-translate-y-0.5", className)}>
      <div
        style={style}
        className={cn(
          hasFooter ? "ticket-body" : "ticket-body-plain",
          "flex h-full flex-col",
          surfaceClassName,
          bodyClassName,
        )}
      >
        {topRailClassName ? (
          <span
            aria-hidden="true"
            className={cn("block h-1 w-full shrink-0", topRailClassName)}
          />
        ) : null}

        <div className={cn("flex-1 p-5 pb-4", contentClassName)}>{children}</div>

        {hasFooter ? (
          <>
            <div
              aria-hidden="true"
              className={cn("ticket-divider", dividerClassName)}
            />
            <div
              className={cn(
                "ticket-footer flex shrink-0 items-center justify-between gap-2 px-5",
                footerClassName ?? "bg-muted/25",
              )}
            >
              {footer}
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
