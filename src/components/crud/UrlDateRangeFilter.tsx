import { useState, type JSX } from "react";
import { format, isValid, parseISO } from "date-fns";
import { Calendar as CalendarIcon, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export interface UrlDateRangeFilterProps {
  fromParam?: string;
  toParam?: string;
  pageParam?: string;
  showPresets?: boolean;
  className?: string;
}

function formatIsoDate(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

function parseDateValue(value: string): Date | undefined {
  if (!value) return undefined;
  const parsed = parseISO(value);
  return isValid(parsed) ? parsed : undefined;
}

/** URL-synced start/end date range filter powered by Shadcn Popover + Calendar. */
export function UrlDateRangeFilter({
  fromParam = "date_from",
  toParam = "date_to",
  pageParam = "page",
  showPresets = false,
  className,
}: UrlDateRangeFilterProps): JSX.Element {
  const { t, i18n } = useTranslation("common");
  const [searchParams, setSearchParams] = useSearchParams();
  const [fromOpen, setFromOpen] = useState(false);
  const [toOpen, setToOpen] = useState(false);

  const isArabic = (i18n.resolvedLanguage ?? i18n.language ?? "ar").startsWith(
    "ar"
  );

  const fromVal = searchParams.get(fromParam) ?? "";
  const toVal = searchParams.get(toParam) ?? "";
  const fromDate = parseDateValue(fromVal);
  const toDate = parseDateValue(toVal);

  const updateRange = (nextFrom: string, nextTo: string): void => {
    const next = new URLSearchParams(searchParams);
    if (nextFrom) {
      next.set(fromParam, nextFrom);
    } else {
      next.delete(fromParam);
    }
    if (nextTo) {
      next.set(toParam, nextTo);
    } else {
      next.delete(toParam);
    }
    next.set(pageParam, "1");
    setSearchParams(next, { replace: true });
  };

  const getPresetRange = (
    days: number | "month"
  ): { from: string; to: string } => {
    const today = new Date();
    const to = formatIsoDate(today);
    if (days === "month") {
      const start = new Date(today.getFullYear(), today.getMonth(), 1);
      return { from: formatIsoDate(start), to };
    }
    const start = new Date(today);
    start.setDate(today.getDate() - days);
    return { from: formatIsoDate(start), to };
  };

  const applyPreset = (days: number | "month"): void => {
    const range = getPresetRange(days);
    updateRange(range.from, range.to);
  };

  const isPresetActive = (days: number | "month"): boolean => {
    const range = getPresetRange(days);
    return fromVal === range.from && toVal === range.to;
  };

  const presetItems: ReadonlyArray<{
    key: number | "month";
    i18nKey: string;
    defaultLabel: string;
  }> = [
    { key: 0, i18nKey: "filter.presets.today", defaultLabel: "Today" },
    { key: 7, i18nKey: "filter.presets.last7Days", defaultLabel: "7d" },
    { key: 30, i18nKey: "filter.presets.last30Days", defaultLabel: "30d" },
    {
      key: "month",
      i18nKey: "filter.presets.thisMonth",
      defaultLabel: "This Month",
    },
  ];

  const startPlaceholder = t("filter.startDate", {
    defaultValue: "Start date",
  });
  const endPlaceholder = t("filter.endDate", {
    defaultValue: "End date",
  });

  return (
    <div className={cn("flex flex-wrap items-center gap-1.5", className)}>
      <div className="flex items-center gap-1">
        <Popover open={fromOpen} onOpenChange={setFromOpen}>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className={cn(
                "h-9 min-w-[112px] justify-between gap-1.5 rounded-xl border-border/70 bg-muted/40 px-2.5 text-xs font-normal hover:bg-muted/70",
                fromDate
                  ? "border-primary/40 bg-primary/5 text-foreground"
                  : "text-muted-foreground"
              )}
            >
              <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
                <CalendarIcon
                  className={cn(
                    "size-3.5 shrink-0",
                    fromDate ? "text-primary" : "text-muted-foreground"
                  )}
                  aria-hidden="true"
                />
                <span className="truncate tabular-nums" dir={fromDate ? "ltr" : undefined}>
                  {fromDate ? formatIsoDate(fromDate) : startPlaceholder}
                </span>
              </span>
              {fromDate ? (
                <span
                  role="button"
                  tabIndex={0}
                  aria-label={t("search.clear", { defaultValue: "Clear" })}
                  onClick={(e) => {
                    e.stopPropagation();
                    updateRange("", toVal);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      updateRange("", toVal);
                    }
                  }}
                  className="inline-flex size-4 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <X className="size-3" aria-hidden="true" />
                </span>
              ) : null}
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align="start"
            className="w-auto rounded-2xl p-2"
            dir={isArabic ? "rtl" : "ltr"}
          >
            <Calendar
              mode="single"
              selected={fromDate}
              disabled={toDate ? { after: toDate } : undefined}
              onSelect={(date) => {
                updateRange(date ? formatIsoDate(date) : "", toVal);
                setFromOpen(false);
              }}
              dir={isArabic ? "rtl" : "ltr"}
            />
          </PopoverContent>
        </Popover>

        <span className="text-xs text-muted-foreground" aria-hidden="true">
          –
        </span>

        <Popover open={toOpen} onOpenChange={setToOpen}>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className={cn(
                "h-9 min-w-[112px] justify-between gap-1.5 rounded-xl border-border/70 bg-muted/40 px-2.5 text-xs font-normal hover:bg-muted/70",
                toDate
                  ? "border-primary/40 bg-primary/5 text-foreground"
                  : "text-muted-foreground"
              )}
            >
              <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
                <CalendarIcon
                  className={cn(
                    "size-3.5 shrink-0",
                    toDate ? "text-primary" : "text-muted-foreground"
                  )}
                  aria-hidden="true"
                />
                <span className="truncate tabular-nums" dir={toDate ? "ltr" : undefined}>
                  {toDate ? formatIsoDate(toDate) : endPlaceholder}
                </span>
              </span>
              {toDate ? (
                <span
                  role="button"
                  tabIndex={0}
                  aria-label={t("search.clear", { defaultValue: "Clear" })}
                  onClick={(e) => {
                    e.stopPropagation();
                    updateRange(fromVal, "");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      updateRange(fromVal, "");
                    }
                  }}
                  className="inline-flex size-4 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <X className="size-3" aria-hidden="true" />
                </span>
              ) : null}
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align="start"
            className="w-auto rounded-2xl p-2"
            dir={isArabic ? "rtl" : "ltr"}
          >
            <Calendar
              mode="single"
              selected={toDate}
              disabled={fromDate ? { before: fromDate } : undefined}
              onSelect={(date) => {
                updateRange(fromVal, date ? formatIsoDate(date) : "");
                setToOpen(false);
              }}
              dir={isArabic ? "rtl" : "ltr"}
            />
          </PopoverContent>
        </Popover>
      </div>

      {showPresets ? (
        <div className="inline-flex h-9 items-center gap-1 rounded-xl border border-border/70 bg-muted/40 p-1">
          {presetItems.map((preset) => {
            const active = isPresetActive(preset.key);
            return (
              <Button
                key={String(preset.key)}
                type="button"
                variant="ghost"
                size="sm"
                aria-pressed={active}
                className={cn(
                  "h-7 rounded-lg px-2.5 text-xs font-medium tabular-nums transition-all",
                  active
                    ? "bg-card text-foreground shadow-xs ring-1 ring-border/60"
                    : "text-muted-foreground hover:bg-transparent hover:text-foreground"
                )}
                onClick={() => applyPreset(preset.key)}
              >
                {t(preset.i18nKey, { defaultValue: preset.defaultLabel })}
              </Button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
