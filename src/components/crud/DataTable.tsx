import { type JSX, type ReactNode } from "react";
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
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
}: DataTableProps<TData>): JSX.Element {
  const { t } = useTranslation("common");

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const columnCount = Math.max(columns.length, 1);
  const currentPage = meta?.current_page ?? 1;
  const lastPage = meta?.last_page ?? 1;
  const total = meta?.total ?? data.length;
  const showPagination = Boolean(meta && (lastPage > 1 || total > 0));

  return (
    <div className="space-y-4">
      {topContent ? <div>{topContent}</div> : null}

      <div className="overflow-hidden rounded-2xl border border-border/80 bg-card text-card-foreground shadow-xs">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow
                  key={headerGroup.id}
                  className="hover:bg-transparent"
                >
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id} className="whitespace-nowrap text-start">
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>

            <TableBody>
              {isLoading ? (
                Array.from({ length: SKELETON_ROW_COUNT }).map((_, rowIdx) => (
                  <TableRow key={`skeleton-row-${rowIdx}`}>
                    {Array.from({ length: columnCount }).map((__, colIdx) => (
                      <TableCell
                        key={`skeleton-cell-${rowIdx}-${colIdx}`}
                        className="text-start"
                      >
                        <Skeleton className="h-5 w-full max-w-[180px]" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : table.getRowModel().rows.length > 0 ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() ? "selected" : undefined}
                    className="transition-colors hover:bg-muted/40"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className="text-start">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow className="hover:bg-transparent">
                  <TableCell
                    colSpan={columnCount}
                    className="h-24 text-center text-sm text-muted-foreground"
                  >
                    {emptyMessage ??
                      t("table.empty", { defaultValue: "No data found." })}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {showPagination ? (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-center text-sm tabular-nums text-muted-foreground sm:text-start">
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
              disabled={isLoading || currentPage <= 1 || !onPageChange}
              onClick={() => onPageChange?.(currentPage - 1)}
            >
              <ChevronLeft
                className="me-1 size-4 rtl:rotate-180"
                aria-hidden="true"
              />
              {t("table.previous", { defaultValue: "Previous" })}
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isLoading || currentPage >= lastPage || !onPageChange}
              onClick={() => onPageChange?.(currentPage + 1)}
            >
              {t("table.next", { defaultValue: "Next" })}
              <ChevronRight
                className="ms-1 size-4 rtl:rotate-180"
                aria-hidden="true"
              />
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
