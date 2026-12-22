import type { JSX } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { cn } from "@/lib/utils";

export type DateRangePreset = "today" | "7d" | "30d" | "this_month";

export interface DateRangePresetBarProps {
  fromParam?: string;
  toParam?: string;
  pageParam?: string;
  className?: string;
}

function formatIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getPresetRange(preset: DateRangePreset): { from: string; to: string } {
  const today = new Date();
  const to = formatIsoDate(today);

  if (preset === "today") {
    return { from: to, to };
  }
  if (preset === "this_month") {
    const start = new Date(today.getFullYear(), today.getMonth(), 1);
    return { from: formatIsoDate(start), to };
  }
  const days = preset === "7d" ? 7 : 30;
  const start = new Date(today);
  start.setDate(today.getDate() - days);
  return { from: formatIsoDate(start), to };
}

const PRESETS: ReadonlyArray<{
  key: DateRangePreset;
  i18nKey: string;
  defaultLabel: string;
}> = [
  { key: "today", i18nKey: "filter.presets.today", defaultLabel: "Today" },
  { key: "7d", i18nKey: "filter.presets.last7Days", defaultLabel: "7d" },
  { key: "30d", i18nKey: "filter.presets.last30Days", defaultLabel: "30d" },
  {
    key: "this_month",
    i18nKey: "filter.presets.thisMonth",
    defaultLabel: "This Month",
  },
];

/** Top segmented pill bar for quick date presets synced with URL search params. */
export function DateRangePresetBar({
  fromParam = "date_from",
  toParam = "date_to",
  pageParam = "page",
  className,
}: DateRangePresetBarProps): JSX.Element {
  const { t } = useTranslation("common");
  const [searchParams, setSearchParams] = useSearchParams();

  const currentFrom = searchParams.get(fromParam) ?? "";
  const currentTo = searchParams.get(toParam) ?? "";

  const handleSelect = (preset: DateRangePreset): void => {
    const range = getPresetRange(preset);
    const isActive = currentFrom === range.from && currentTo === range.to;
    const next = new URLSearchParams(searchParams);

    if (isActive) {
      next.delete(fromParam);
      next.delete(toParam);
    } else {
      next.set(fromParam, range.from);
      next.set(toParam, range.to);
    }
    next.set(pageParam, "1");
    setSearchParams(next, { replace: true });
  };

  return (
    <div
      role="group"
      aria-label={t("filter.datePresets", { defaultValue: "Date presets" })}
      className={cn(
        "inline-flex h-9 items-center gap-1 overflow-x-auto rounded-xl border border-border/70 bg-muted/50 p-1",
        className
      )}
    >
      {PRESETS.map((preset) => {
        const range = getPresetRange(preset.key);
        const isActive = currentFrom === range.from && currentTo === range.to;

        return (
          <button
            key={preset.key}
            type="button"
            aria-pressed={isActive}
            data-testid={`date-preset-${preset.key}`}
            onClick={() => handleSelect(preset.key)}
            className={cn(
              "h-7 whitespace-nowrap rounded-lg px-3 text-xs font-medium tabular-nums transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isActive
                ? "bg-card text-foreground shadow-xs ring-1 ring-border/60"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {t(preset.i18nKey, { defaultValue: preset.defaultLabel })}
          </button>
        );
      })}
    </div>
  );
}
