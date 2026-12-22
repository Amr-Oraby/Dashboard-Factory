import type { JSX } from "react";
import { RotateCcw } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface ClearFiltersButtonProps {
  hasActiveFilters: boolean;
  onClear: () => void;
  className?: string;
}

/** Inline reset button rendered at the end of single-line filter bars when filters are active. */
export function ClearFiltersButton({
  hasActiveFilters,
  onClear,
  className,
}: ClearFiltersButtonProps): JSX.Element | null {
  const { t } = useTranslation("common");

  if (!hasActiveFilters) {
    return null;
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={onClear}
      data-testid="clear-all-filters"
      className={cn(
        "h-9 shrink-0 gap-1.5 rounded-full px-3 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground",
        className
      )}
    >
      <RotateCcw className="size-3.5" aria-hidden="true" />
      <span>{t("clearAll", { defaultValue: "Clear all" })}</span>
    </Button>
  );
}
