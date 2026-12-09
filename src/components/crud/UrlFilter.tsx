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
      <SelectTrigger className="w-full min-w-[160px] sm:w-[200px] text-start">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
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
