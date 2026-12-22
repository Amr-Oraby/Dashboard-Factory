import { type JSX, useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { Input } from "@/components/ui/input";

export interface UrlSearchProps {
  paramKey?: string;
  placeholder?: string;
}

const DEBOUNCE_DELAY_MS = 350;

/** Debounced search input synced with URL search params, resetting page to 1 on change. */
export function UrlSearch({
  paramKey = "search",
  placeholder,
}: UrlSearchProps): JSX.Element {
  const { t } = useTranslation("common");
  const [searchParams, setSearchParams] = useSearchParams();

  const urlValue = searchParams.get(paramKey) ?? "";
  const [inputValue, setInputValue] = useState(urlValue);
  const searchParamsRef = useRef(searchParams);
  searchParamsRef.current = searchParams;

  useEffect(() => {
    setInputValue(urlValue);
  }, [urlValue]);

  useEffect(() => {
    const trimmed = inputValue.trim();
    if (trimmed === urlValue) {
      return;
    }

    const timer = window.setTimeout(() => {
      const next = new URLSearchParams(searchParamsRef.current);
      if (trimmed) {
        next.set(paramKey, trimmed);
      } else {
        next.delete(paramKey);
      }
      next.set("page", "1");
      setSearchParams(next, { replace: true });
    }, DEBOUNCE_DELAY_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, [inputValue, paramKey, setSearchParams, urlValue]);

  const handleClear = (): void => {
    setInputValue("");
    const next = new URLSearchParams(searchParamsRef.current);
    next.delete(paramKey);
    next.set("page", "1");
    setSearchParams(next, { replace: true });
  };

  const resolvedPlaceholder =
    placeholder ?? t("search.placeholder", { defaultValue: "Search..." });

  return (
    <div className="group relative flex h-9 w-full items-center rounded-xl border border-border/70 bg-muted/50 transition-colors focus-within:border-primary/40 focus-within:bg-card focus-within:ring-2 focus-within:ring-primary/15 sm:max-w-xs">
      <Search
        className="pointer-events-none absolute top-1/2 start-3 size-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary"
        aria-hidden="true"
      />
      <Input
        type="search"
        value={inputValue}
        onChange={(event) => setInputValue(event.target.value)}
        placeholder={resolvedPlaceholder}
        aria-label={resolvedPlaceholder}
        className="h-full border-0 bg-transparent ps-9 pe-9 text-sm shadow-none focus-visible:ring-0 text-start"
      />
      {inputValue ? (
        <button
          type="button"
          onClick={handleClear}
          aria-label={t("search.clear", { defaultValue: "Clear search" })}
          className="absolute top-1/2 end-2 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="size-3.5" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
