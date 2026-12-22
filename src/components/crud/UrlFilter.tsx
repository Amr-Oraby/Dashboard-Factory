import { type JSX } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export interface FilterOption {
  label: string;
  value: string;
}

export interface UrlFilterProps {
  filterKey: string;
  placeholder: string;
  options: FilterOption[];
}

const ALL_OPTION_VALUE = "__all__";

/** URL-synchronized select filter that resets pagination to page 1 on change. */
export function UrlFilter({
  filterKey,
  placeholder,
  options,
}: UrlFilterProps): JSX.Element {
  const { t } = useTranslation("common");
  const [searchParams, setSearchParams] = useSearchParams();

  const currentValue = searchParams.get(filterKey) ?? "";
  const isActive = Boolean(currentValue && currentValue !== ALL_OPTION_VALUE);

  const handleValueChange = (value: string): void => {
    const next = new URLSearchParams(searchParams);
    if (value === ALL_OPTION_VALUE || value === "") {
      next.delete(filterKey);
    } else {
      next.set(filterKey, value);
    }
    next.set("page", "1");
    setSearchParams(next, { replace: true });
  };

  return (
    <Select value={currentValue} onValueChange={handleValueChange}>
      <SelectTrigger
        className={cn(
          "h-9 w-full min-w-[120px] rounded-xl px-2.5 text-xs transition-colors sm:w-[140px] text-start",
          isActive && "border-primary/40 bg-primary/5 text-foreground"
        )}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className="rounded-xl">
        <SelectItem value={ALL_OPTION_VALUE}>
          {t("filter.all", { defaultValue: "All" })}
        </SelectItem>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
