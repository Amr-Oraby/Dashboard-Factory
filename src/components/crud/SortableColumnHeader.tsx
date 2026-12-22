import type { JSX } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { cn } from "@/lib/utils";

export interface SortableColumnHeaderProps {
  label: string;
  column: string;
  sortByParam?: string;
  sortDirParam?: string;
  pageParam?: string;
  className?: string;
}

/**
 * Clickable table column header synced with URL `sort_by` and `sort_dir` params.
 * Cycles through: none -> desc -> asc -> none, resetting pagination to page 1.
 */
export function SortableColumnHeader({
  label,
  column,
  sortByParam = "sort_by",
  sortDirParam = "sort_dir",
  pageParam = "page",
  className,
}: SortableColumnHeaderProps): JSX.Element {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentSortBy = searchParams.get(sortByParam) ?? "";
  const currentSortDir = searchParams.get(sortDirParam) ?? "";

  const isActive = currentSortBy === column;
  const isAsc = isActive && currentSortDir === "asc";
  const isDesc = isActive && currentSortDir === "desc";

  const handleToggle = (): void => {
    const next = new URLSearchParams(searchParams);
    if (!isActive || (!isAsc && !isDesc)) {
      next.set(sortByParam, column);
      next.set(sortDirParam, "desc");
    } else if (isDesc) {
      next.set(sortByParam, column);
      next.set(sortDirParam, "asc");
    } else {
      next.delete(sortByParam);
      next.delete(sortDirParam);
    }
    next.set(pageParam, "1");
    setSearchParams(next, { replace: true });
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      data-testid={`sort-${column}`}
      className={cn(
        "inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isActive && "text-primary",
        className
      )}
    >
      <span>{label}</span>
      {isAsc ? (
        <ArrowUp className="size-3.5 shrink-0" aria-hidden="true" />
      ) : isDesc ? (
        <ArrowDown className="size-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <ArrowUpDown
          className="size-3.5 shrink-0 opacity-60"
          aria-hidden="true"
        />
      )}
    </button>
  );
}
