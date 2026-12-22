import type { JSX } from "react";
import { Calendar } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface UrlDateRangeFilterProps {
  fromParam?: string;
  toParam?: string;
  pageParam?: string;
  showPresets?: boolean;
  className?: string;
}

function formatIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** URL-synced start/end date range filter with optional inline quick presets. */
export function UrlDateRangeFilter({
  fromParam = "date_from",
  toParam = "date_to",
  pageParam = "page",
  showPresets = false,
  className,
}: UrlDateRangeFilterProps): JSX.Element {
  const { t } = useTranslation("common");
  const [searchParams, setSearchParams] = useSearchParams();

  const fromVal = searchParams.get(fromParam) ?? "";
  const toVal = searchParams.get(toParam) ?? "";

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

  const getPresetRange = (days: number | "month"): { from: string; to: string } => {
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
    { key: "month", i18nKey: "filter.presets.thisMonth", defaultLabel: "This Month" },
  ];

  const hasRange = Boolean(fromVal || toVal);

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <div
        className={cn(
          "flex h-9 items-center gap-1.5 rounded-xl border border-border/70 bg-muted/40 px-2.5 transition-colors",
          hasRange && "border-primary/40 bg-primary/5"
        )}
      >
        <Calendar
          className={cn(
            "size-3.5 shrink-0 text-muted-foreground transition-colors",
            hasRange && "text-primary"
          )}
          aria-hidden="true"
        />
        <Input
          type="date"
          dir="ltr"
          value={fromVal}
          aria-label={t("filter.fromDate", { defaultValue: "From date" })}
          onChange={(e) => updateRange(e.target.value, toVal)}
          className="h-7 w-full border-0 bg-transparent px-1 text-xs tabular-nums shadow-none focus-visible:ring-0 sm:w-[126px]"
        />
        <span className="text-xs text-muted-foreground" aria-hidden="true">
          –
        </span>
        <Input
          type="date"
          dir="ltr"
          value={toVal}
          aria-label={t("filter.toDate", { defaultValue: "To date" })}
          onChange={(e) => updateRange(fromVal, e.target.value)}
          className="h-7 w-full border-0 bg-transparent px-1 text-xs tabular-nums shadow-none focus-visible:ring-0 sm:w-[126px]"
        />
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
