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

  const applyPreset = (days: number | "month"): void => {
    const today = new Date();
    const to = formatIsoDate(today);
    if (days === "month") {
      const start = new Date(today.getFullYear(), today.getMonth(), 1);
      updateRange(formatIsoDate(start), to);
      return;
    }
    const start = new Date(today);
    start.setDate(today.getDate() - days);
    updateRange(formatIsoDate(start), to);
  };

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <div className="flex items-center gap-1.5">
        <Calendar
          className="size-4 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          type="date"
          dir="ltr"
          value={fromVal}
          aria-label={t("filter.fromDate", { defaultValue: "From date" })}
          onChange={(e) => updateRange(e.target.value, toVal)}
          className="h-9 w-full sm:w-[148px]"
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
          className="h-9 w-full sm:w-[148px]"
        />
      </div>

      {showPresets ? (
        <div className="flex flex-wrap items-center gap-1">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-8 px-2 text-xs"
            onClick={() => applyPreset(0)}
          >
            {t("filter.presets.today", { defaultValue: "Today" })}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-8 px-2 text-xs"
            onClick={() => applyPreset(7)}
          >
            {t("filter.presets.last7Days", { defaultValue: "7d" })}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-8 px-2 text-xs"
            onClick={() => applyPreset(30)}
          >
            {t("filter.presets.last30Days", { defaultValue: "30d" })}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-8 px-2 text-xs"
            onClick={() => applyPreset("month")}
          >
            {t("filter.presets.thisMonth", { defaultValue: "This Month" })}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
