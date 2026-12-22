import { type JSX, type ReactNode, useMemo, useState } from "react";
import {
  type ColumnDef,
  type RowSelectionState,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { ChevronLeft, ChevronRight, Inbox, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { FloatingBar } from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

export interface PaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface DataTableProps<TData> {
  columns: ColumnDef<TData>[];
  data: TData[];
  isLoading?: boolean;
  meta?: PaginationMeta;
  onPageChange?: (page: number) => void;
  topContent?: ReactNode;
  emptyMessage?: string;
  enableRowSelection?: boolean;
  getRowId?: (row: TData, index: number) => string;
  bulkActions?: (selectedRows: TData[], clearSelection: () => void) => ReactNode;
}

/** Computes the 1-based global row index across paginated table pages. */
export function getRowIndex(
  page: number,
  perPage: number,
  rowIndex: number
): number {
  return (page - 1) * (perPage || 10) + rowIndex + 1;
}

const SKELETON_ROW_COUNT = 5;

/** Reusable server-paginated data table built on TanStack Table v8. */
export function DataTable<TData>({
  columns,
  data,
  isLoading = false,
  meta,
  onPageChange,
  topContent,
  emptyMessage,
  enableRowSelection = false,
  getRowId,
  bulkActions,
}: DataTableProps<TData>): JSX.Element {
  const { t } = useTranslation("common");
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  const selectionColumn = useMemo<ColumnDef<TData>>(
    () => ({
      id: "__select__",
      header: ({ table: tbl }) => (
        <div className="flex items-center justify-center">
          <input
            type="checkbox"
            checked={tbl.getIsAllPageRowsSelected()}
            ref={(el) => {
              if (el) {
                el.indeterminate = tbl.getIsSomePageRowsSelected();
              }
            }}
            onChange={tbl.getToggleAllPageRowsSelectedHandler()}
            aria-label={t("table.selectAll", { defaultValue: "Select all rows" })}
            className="size-4 cursor-pointer rounded-[5px] border-input accent-primary transition-transform active:scale-95"
          />
        </div>
      ),
      cell: ({ row }) => (
        <div className="flex items-center justify-center">
          <input
            type="checkbox"
            checked={row.getIsSelected()}
            disabled={!row.getCanSelect()}
            onChange={row.getToggleSelectedHandler()}
            aria-label={t("table.selectRow", { defaultValue: "Select row" })}
            className="size-4 cursor-pointer rounded-[5px] border-input accent-primary transition-transform active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
      size: 44,
    }),
    [t]
  );

  const resolvedColumns = useMemo<ColumnDef<TData>[]>(
    () => (enableRowSelection ? [selectionColumn, ...columns] : columns),
    [columns, enableRowSelection, selectionColumn]
  );

  const table = useReactTable({
    data,
    columns: resolvedColumns,
    getCoreRowModel: getCoreRowModel(),
    enableRowSelection,
    getRowId,
    state: {
      rowSelection,
    },
    onRowSelectionChange: setRowSelection,
  });

  const selectedRows = enableRowSelection
    ? table.getSelectedRowModel().rows.map((row) => row.original)
    : [];

  const clearSelection = (): void => {
    setRowSelection({});
  };

  const columnCount = Math.max(resolvedColumns.length, 1);
  const currentPage = meta?.current_page ?? 1;
  const lastPage = meta?.last_page ?? 1;
  const total = meta?.total ?? data.length;
  const showPagination = Boolean(meta && (lastPage > 1 || total > 0));

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        {topContent ? (
          <div className="border-b border-border/60 px-4 py-3 sm:px-5">
            {topContent}
          </div>
        ) : null}

        {/* Desktop & Tablet Table View (sticky header, airy rows) */}
        <div className="hidden overflow-x-auto md:block">
          <Table>
            <TableHeader className="sticky top-0 z-10 bg-muted/40 backdrop-blur-sm">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow
                  key={headerGroup.id}
                  className="border-border/60 hover:bg-transparent"
                >
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      className={cn(
                        "h-11 whitespace-nowrap text-xs font-semibold tracking-wide text-muted-foreground text-start",
                        header.id === "__select__" && "w-11 px-3",
                      )}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>

            <TableBody>
              {isLoading ? (
                Array.from({ length: SKELETON_ROW_COUNT }).map((_, rowIdx) => (
                  <TableRow
                    key={`skeleton-row-${rowIdx}`}
                    className="border-border/50"
                  >
                    {Array.from({ length: columnCount }).map((__, colIdx) => (
                      <TableCell
                        key={`skeleton-cell-${rowIdx}-${colIdx}`}
                        className={cn(
                          "py-4 text-start",
                          enableRowSelection && colIdx === 0 && "w-11 px-3",
                        )}
                      >
                        {enableRowSelection && colIdx === 0 ? (
                          <Skeleton className="mx-auto size-4 rounded-[5px]" />
                        ) : (
                          <Skeleton className="h-4 w-full max-w-[180px] rounded-md" />
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : table.getRowModel().rows.length > 0 ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() ? "selected" : undefined}
                    className={cn(
                      "border-border/50 transition-colors hover:bg-muted/35",
                      row.getIsSelected() && "bg-primary/5 hover:bg-primary/10",
                    )}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        className={cn(
                          "py-3.5 text-start",
                          cell.column.id === "__select__" && "w-11 px-3",
                        )}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow className="hover:bg-transparent">
                  <TableCell colSpan={columnCount} className="h-36 text-center">
                    <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-muted/60">
                        <Inbox className="size-5 opacity-70" aria-hidden="true" />
                      </span>
                      <p className="text-sm font-medium">
                        {emptyMessage ??
                          t("table.empty", { defaultValue: "No data found." })}
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Mobile Stacked Card Layout (reuses same TanStack rows/cells — zero duplication) */}
        <div className="divide-y divide-border/60 md:hidden">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, idx) => (
              <div key={`mobile-skel-${idx}`} className="space-y-2.5 p-4">
                <Skeleton className="h-4 w-2/3 rounded-md" />
                <Skeleton className="h-3.5 w-1/2 rounded-md" />
                <Skeleton className="h-3.5 w-3/4 rounded-md" />
              </div>
            ))
          ) : table.getRowModel().rows.length > 0 ? (
            table.getRowModel().rows.map((row) => (
              <div
                key={`mobile-${row.id}`}
                data-state={row.getIsSelected() ? "selected" : undefined}
                className={cn(
                  "space-y-2.5 p-4 text-start transition-colors",
                  row.getIsSelected() && "bg-primary/5",
                )}
              >
                {row.getVisibleCells().map((cell) => {
                  const headerDef = cell.column.columnDef.header;
                  return (
                    <div
                      key={`mobile-cell-${cell.id}`}
                      className="flex items-start justify-between gap-3 text-xs"
                    >
                      {typeof headerDef === "string" ? (
                        <span className="shrink-0 font-medium text-muted-foreground">
                          {headerDef}
                        </span>
                      ) : (
                        <span className="shrink-0 font-mono-id text-[10px] uppercase text-muted-foreground">
                          {cell.column.id}
                        </span>
                      )}
                      <div className="min-w-0 text-end">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 p-8 text-center text-muted-foreground">
              <span className="flex size-10 items-center justify-center rounded-xl bg-muted/60">
                <Inbox className="size-5 opacity-70" aria-hidden="true" />
              </span>
              <p className="text-sm font-medium">
                {emptyMessage ??
                  t("table.empty", { defaultValue: "No data found." })}
              </p>
            </div>
          )}
        </div>

        {showPagination ? (
          <div className="flex flex-col gap-3 border-t border-border/60 bg-muted/20 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <p className="text-center text-xs font-medium tabular-nums text-muted-foreground sm:text-start">
              {t("table.paginationSummary", {
                current: currentPage,
                last: lastPage,
                total,
                defaultValue: `Page ${currentPage} of ${lastPage} (${total} total)`,
              })}
            </p>

            <div className="flex items-center justify-center gap-2 sm:justify-end">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 rounded-lg text-xs tabular-nums"
                disabled={isLoading || currentPage <= 1 || !onPageChange}
                onClick={() => onPageChange?.(currentPage - 1)}
              >
                <ChevronLeft
                  className="me-1 size-3.5 rtl:rotate-180"
                  aria-hidden="true"
                />
                {t("table.previous", { defaultValue: "Previous" })}
              </Button>

              <span className="min-w-12 text-center text-xs font-semibold tabular-nums text-foreground">
                {currentPage} / {lastPage}
              </span>

              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 rounded-lg text-xs tabular-nums"
                disabled={isLoading || currentPage >= lastPage || !onPageChange}
                onClick={() => onPageChange?.(currentPage + 1)}
              >
                {t("table.next", { defaultValue: "Next" })}
                <ChevronRight
                  className="ms-1 size-3.5 rtl:rotate-180"
                  aria-hidden="true"
                />
              </Button>
            </div>
          </div>
        ) : null}
      </div>

      {enableRowSelection ? (
        <FloatingBar visible={selectedRows.length > 0}>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold tabular-nums text-foreground">
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-primary px-2 text-xs font-bold text-primary-foreground">
              {selectedRows.length}
            </span>
            <span className="hidden sm:inline">
              {t("table.selected", {
                count: selectedRows.length,
                defaultValue: "selected",
              })}
            </span>
          </span>

          {bulkActions ? (
            <>
              <span className="h-5 w-px bg-border/80" aria-hidden="true" />
              <div className="flex items-center gap-2">
                {bulkActions(selectedRows, clearSelection)}
              </div>
            </>
          ) : null}

          <span className="h-5 w-px bg-border/80" aria-hidden="true" />

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={clearSelection}
            className="h-8 gap-1 rounded-lg px-2.5 text-xs text-muted-foreground hover:text-foreground"
          >
            <X className="size-3.5" aria-hidden="true" />
            <span>{t("table.clearSelection", { defaultValue: "Clear" })}</span>
          </Button>
        </FloatingBar>
      ) : null}
    </div>
  );
}
