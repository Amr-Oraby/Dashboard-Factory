import { type JSX, useState } from "react";
import {
  AlertCircle,
  Bell,
  CheckCheck,
  CheckCircle2,
  Info,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export type AlertItemVariant =
  | "default"
  | "success"
  | "info"
  | "warning"
  | "destructive";

export interface AlertNotificationItem {
  id: string | number;
  title: string;
  body?: string | null;
  createdAt?: string | null;
  isRead?: boolean;
  variant?: AlertItemVariant;
}

export interface AlertsBellPopoverProps {
  items?: AlertNotificationItem[];
  unreadCount?: number;
  isLoading?: boolean;
  isError?: boolean;
  isMarkingAll?: boolean;
  onRetry?: () => void;
  onSelectItem?: (item: AlertNotificationItem) => void;
  onMarkAllRead?: () => void;
}

function getAlertVisual(variant: AlertItemVariant = "default") {
  switch (variant) {
    case "success":
      return {
        icon: CheckCircle2,
        className: "bg-success/15 text-success",
      };
    case "warning":
      return {
        icon: AlertCircle,
        className: "bg-warning/15 text-warning",
      };
    case "destructive":
      return {
        icon: AlertCircle,
        className: "bg-destructive/10 text-destructive",
      };
    case "info":
      return {
        icon: Info,
        className: "bg-primary/10 text-primary",
      };
    default:
      return {
        icon: Bell,
        className: "bg-muted text-foreground",
      };
  }
}

/** Reusable topbar notifications bell popover ready to wire to any client alerts endpoint. */
export function AlertsBellPopover({
  items = [],
  unreadCount,
  isLoading = false,
  isError = false,
  isMarkingAll = false,
  onRetry,
  onSelectItem,
  onMarkAllRead,
}: AlertsBellPopoverProps): JSX.Element {
  const { t, i18n } = useTranslation("common");
  const isArabic = (i18n.resolvedLanguage ?? i18n.language ?? "ar").startsWith(
    "ar"
  );
  const [open, setOpen] = useState(false);

  const computedUnreadCount =
    unreadCount ?? items.filter((item) => !item.isRead).length;

  function handleSelect(item: AlertNotificationItem): void {
    onSelectItem?.(item);
    setOpen(false);
  }

  return (
    <DropdownMenu
      open={open}
      onOpenChange={setOpen}
      dir={isArabic ? "rtl" : "ltr"}
    >
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={t("alerts.triggerLabel", {
            defaultValue: "Notifications",
          })}
          title={t("alerts.triggerLabel", {
            defaultValue: "Notifications",
          })}
          className="relative inline-flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.07] text-white transition-colors hover:bg-white/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          <Bell className="size-4" aria-hidden="true" />
          {computedUnreadCount > 0 ? (
            <span
              data-testid="alerts-unread-badge"
              className="absolute -end-1.5 -top-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold leading-none text-destructive-foreground"
            >
              {computedUnreadCount > 99 ? "99+" : computedUnreadCount}
            </span>
          ) : null}
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-[320px] overflow-hidden rounded-2xl border-border/80 bg-card p-0 shadow-2xl shadow-primary/10 sm:w-[340px]"
      >
        <div className="flex items-center justify-between gap-3 bg-muted/30 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-foreground">
              {t("alerts.title", { defaultValue: "Notifications" })}
            </span>
            {computedUnreadCount > 0 ? (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary/10 px-1.5 text-[11px] font-semibold tabular-nums text-primary">
                {computedUnreadCount}
              </span>
            ) : null}
          </div>

          {onMarkAllRead ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={computedUnreadCount === 0 || isMarkingAll}
              onClick={onMarkAllRead}
              className="h-7 gap-1.5 rounded-lg px-2.5 text-xs text-muted-foreground hover:text-primary"
            >
              {isMarkingAll ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                <CheckCheck className="size-3.5" />
              )}
              <span>
                {t("alerts.markAllRead", { defaultValue: "Mark all read" })}
              </span>
            </Button>
          ) : null}
        </div>

        <DropdownMenuSeparator className="my-0" />

        <div className="max-h-[320px] space-y-1 overflow-y-auto p-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {isLoading ? (
            <div className="space-y-2 p-1">
              <Skeleton className="h-16 w-full rounded-xl" />
              <Skeleton className="h-16 w-full rounded-xl" />
              <Skeleton className="h-16 w-full rounded-xl" />
            </div>
          ) : isError ? (
            <div className="flex flex-col items-center gap-2.5 px-4 py-8 text-center">
              <p className="text-xs text-muted-foreground">
                {t("alerts.loadError", {
                  defaultValue: "Failed to load notifications.",
                })}
              </p>
              {onRetry ? (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={onRetry}
                >
                  <RefreshCw className="me-1.5 size-3.5" />
                  {t("alerts.retry", { defaultValue: "Retry" })}
                </Button>
              ) : null}
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
              <span className="flex size-10 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                <Bell className="size-5" aria-hidden="true" />
              </span>
              <p className="text-xs text-muted-foreground">
                {t("alerts.empty", { defaultValue: "No notifications yet." })}
              </p>
            </div>
          ) : (
            items.map((item) => {
              const visual = getAlertVisual(item.variant);
              const Icon = visual.icon;

              return (
                <DropdownMenuItem
                  key={item.id}
                  onSelect={() => handleSelect(item)}
                  className={cn(
                    "flex cursor-pointer items-center gap-2.5 rounded-xl border p-2.5 text-start transition-colors",
                    !item.isRead
                      ? "border-primary/15 bg-primary/[0.04] focus:bg-primary/[0.08]"
                      : "border-transparent bg-transparent hover:bg-muted/60 focus:bg-muted/60"
                  )}
                >
                  <span
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-lg",
                      visual.className
                    )}
                    aria-hidden="true"
                  >
                    <Icon className="size-3.5" />
                  </span>

                  <div className="min-w-0 flex-1 space-y-0.5 text-start">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "truncate text-xs font-medium text-foreground",
                          !item.isRead && "font-bold"
                        )}
                      >
                        {item.title}
                      </span>
                      {!item.isRead ? (
                        <span
                          className="size-2 shrink-0 rounded-full bg-primary"
                          aria-label={t("alerts.unreadDot", {
                            defaultValue: "Unread",
                          })}
                        />
                      ) : null}
                    </div>

                    {item.body ? (
                      <p className="truncate text-[11px] text-muted-foreground">
                        {item.body}
                      </p>
                    ) : null}

                    {item.createdAt ? (
                      <p className="pt-0.5 text-[11px] text-muted-foreground/75">
                        <span dir="ltr" className="tabular-nums">
                          {item.createdAt}
                        </span>
                      </p>
                    ) : null}
                  </div>
                </DropdownMenuItem>
              );
            })
          )}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
