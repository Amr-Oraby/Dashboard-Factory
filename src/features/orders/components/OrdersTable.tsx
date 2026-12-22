import { type JSX, useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { CheckCircle2, Download, Eye, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useSearchParams } from "react-router-dom";
import { ClearFiltersButton } from "@/components/crud/ClearFiltersButton";
import { DataTable, getRowIndex } from "@/components/crud/DataTable";
import { DateRangePresetBar } from "@/components/crud/DateRangePresetBar";
import { DeleteConfirmDialog } from "@/components/crud/DeleteConfirmDialog";
import { SortableColumnHeader } from "@/components/crud/SortableColumnHeader";
import { TableActionMenu } from "@/components/crud/TableActionMenu";
import { UrlDateRangeFilter } from "@/components/crud/UrlDateRangeFilter";
import { UrlFilter } from "@/components/crud/UrlFilter";
import { UrlSearch } from "@/components/crud/UrlSearch";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { exportToCsv } from "@/lib/exportCsv";
import { toast } from "@/lib/toast";
import { cn } from "@/lib/utils";
import {
  useBulkDeleteOrders,
  useBulkUpdateOrderStatus,
  useDeleteOrder,
  useOrders,
  useUpdateOrderStatus,
} from "../hooks";
import type {
  Order,
  OrdersQueryParams,
  OrderStatus,
  PaymentMethod,
} from "../types";

export const ORDER_STATUS_BADGE_CLASSES: Record<OrderStatus, string> = {
  completed:
    "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  processing:
    "border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  pending:
    "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  cancelled:
    "border-destructive/25 bg-destructive/10 text-destructive",
};

function formatCurrency(amount: number, currency: string): string {
  return `${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} ${currency}`;
}

function formatDate(iso: string, locale: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString(locale === "ar" ? "ar-SA-u-nu-latn" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export interface OrdersTableProps {
  onSummaryChange?: (summary: {
    total_orders: number;
    total_revenue: number;
    pending_count: number;
    completed_count: number;
  }) => void;
}

export function OrdersTable(): JSX.Element {
  const { t, i18n } = useTranslation("orders");
  const [searchParams, setSearchParams] = useSearchParams();
  const isArabic = i18n.language === "ar";

  const [orderToDelete, setOrderToDelete] = useState<Order | null>(null);
  const [bulkDeleteIds, setBulkDeleteIds] = useState<number[] | null>(null);
  const [bulkClearFn, setBulkClearFn] = useState<(() => void) | null>(null);

  const page = Math.max(1, Number(searchParams.get("page") || "1"));
  const perPage = 10;
  const search = searchParams.get("search") || "";
  const status = (searchParams.get("status") || "") as OrderStatus | "";
  const paymentMethod = (searchParams.get("payment_method") || "") as
    | PaymentMethod
    | "";
  const dateFrom = searchParams.get("date_from") || "";
  const dateTo = searchParams.get("date_to") || "";
  const sortBy = (searchParams.get("sort_by") ||
    "created_at") as NonNullable<OrdersQueryParams["sort_by"]>;
  const sortDir = (searchParams.get("sort_dir") === "asc"
    ? "asc"
    : "desc") as NonNullable<OrdersQueryParams["sort_dir"]>;

  const queryParams: OrdersQueryParams = useMemo(
    () => ({
      page,
      per_page: perPage,
      search: search || undefined,
      status: status || undefined,
      payment_method: paymentMethod || undefined,
      date_from: dateFrom || undefined,
      date_to: dateTo || undefined,
      sort_by: sortBy,
      sort_dir: sortDir,
    }),
    [page, perPage, search, status, paymentMethod, dateFrom, dateTo, sortBy, sortDir]
  );

  const { data, isLoading } = useOrders(queryParams);
  const updateStatusMutation = useUpdateOrderStatus();
  const deleteOrderMutation = useDeleteOrder();
  const bulkUpdateMutation = useBulkUpdateOrderStatus();
  const bulkDeleteMutation = useBulkDeleteOrders();

  const orders = data?.data ?? [];
  const meta = data?.meta;

  const handlePageChange = (nextPage: number): void => {
    const next = new URLSearchParams(searchParams);
    next.set("page", String(nextPage));
    setSearchParams(next);
  };

  const handleExport = (rowsToExport: Order[]): void => {
    if (rowsToExport.length === 0) return;
    exportToCsv(
      `orders-${new Date().toISOString().slice(0, 10)}.csv`,
      [
        {
          header: t("table.orderNumber"),
          accessor: (row) => row.order_number,
        },
        {
          header: t("table.customer"),
          accessor: (row) =>
            isArabic ? row.customer_name_ar : row.customer_name_en,
        },
        {
          header: t("show.email"),
          accessor: (row) => row.customer_email,
        },
        {
          header: t("table.items"),
          accessor: (row) => row.items_count,
        },
        {
          header: t("table.paymentMethod"),
          accessor: (row) => t(`payment.${row.payment_method}`),
        },
        {
          header: t("table.total"),
          accessor: (row) => row.total,
        },
        {
          header: t("table.status"),
          accessor: (row) => t(`status.${row.status}`),
        },
        {
          header: t("table.createdAt"),
          accessor: (row) => row.created_at,
        },
      ],
      rowsToExport
    );
    toast.success(t("messages.exported"));
  };

  const hasActiveFilters = Boolean(
    search || status || paymentMethod || dateFrom || dateTo
  );

  const handleClearFilters = (): void => {
    const next = new URLSearchParams(searchParams);
    next.delete("search");
    next.delete("status");
    next.delete("payment_method");
    next.delete("date_from");
    next.delete("date_to");
    next.delete("page");
    setSearchParams(next);
  };

  const statusOptions = useMemo(
    () => [
      { value: "completed", label: t("status.completed") },
      { value: "processing", label: t("status.processing") },
      { value: "pending", label: t("status.pending") },
      { value: "cancelled", label: t("status.cancelled") },
    ],
    [t]
  );

  const paymentOptions = useMemo(
    () => [
      { value: "apple_pay", label: t("payment.apple_pay") },
      { value: "card", label: t("payment.card") },
      { value: "bank_transfer", label: t("payment.bank_transfer") },
      { value: "cod", label: t("payment.cod") },
    ],
    [t]
  );

  const columns = useMemo<ColumnDef<Order>[]>(
    () => [
      {
        id: "index",
        header: () => (
          <span className="tabular-nums">{t("table.index")}</span>
        ),
        cell: ({ row }) => (
          <span className="text-xs font-medium tabular-nums text-muted-foreground">
            {getRowIndex(meta?.current_page ?? page, meta?.per_page ?? perPage, row.index)}
          </span>
        ),
      },
      {
        accessorKey: "order_number",
        header: () => (
          <SortableColumnHeader
            column="order_number"
            label={t("table.orderNumber")}
          />
        ),
        cell: ({ row }) => (
          <Link
            to={`/orders/show/${row.original.id}`}
            dir="ltr"
            className="inline-block font-mono text-xs font-semibold tabular-nums text-primary hover:underline"
          >
            {row.original.order_number}
          </Link>
        ),
      },
      {
        id: "customer",
        header: () => t("table.customer"),
        cell: ({ row }) => {
          const name = isArabic
            ? row.original.customer_name_ar
            : row.original.customer_name_en;
          return (
            <div className="min-w-[140px] text-start">
              <p className="truncate text-sm font-medium text-foreground">
                {name}
              </p>
              <p
                dir="ltr"
                className="truncate text-xs text-muted-foreground text-start"
              >
                {row.original.customer_email}
              </p>
            </div>
          );
        },
      },
      {
        accessorKey: "items_count",
        header: () => t("table.items"),
        cell: ({ row }) => (
          <span className="whitespace-nowrap text-xs font-medium tabular-nums text-muted-foreground">
            {t("table.itemsCount", { count: row.original.items_count })}
          </span>
        ),
      },
      {
        accessorKey: "payment_method",
        header: () => t("table.paymentMethod"),
        cell: ({ row }) => (
          <span className="whitespace-nowrap text-xs font-medium text-foreground">
            {t(`payment.${row.original.payment_method}`)}
          </span>
        ),
      },
      {
        accessorKey: "total",
        header: () => (
          <SortableColumnHeader column="total" label={t("table.total")} />
        ),
        cell: ({ row }) => (
          <span
            dir="ltr"
            className="inline-block whitespace-nowrap text-sm font-semibold tabular-nums text-foreground"
          >
            {formatCurrency(row.original.total, row.original.currency)}
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: () => (
          <SortableColumnHeader column="status" label={t("table.status")} />
        ),
        cell: ({ row }) => (
          <Badge
            variant="outline"
            className={cn(
              "whitespace-nowrap border font-medium",
              ORDER_STATUS_BADGE_CLASSES[row.original.status]
            )}
          >
            {t(`status.${row.original.status}`)}
          </Badge>
        ),
      },
      {
        accessorKey: "created_at",
        header: () => (
          <SortableColumnHeader
            column="created_at"
            label={t("table.createdAt")}
          />
        ),
        cell: ({ row }) => (
          <span
            dir="ltr"
            className="inline-block whitespace-nowrap text-xs tabular-nums text-muted-foreground"
          >
            {formatDate(row.original.created_at, i18n.language)}
          </span>
        ),
      },
      {
        id: "actions",
        header: () => (
          <span className="sr-only">{t("table.actions")}</span>
        ),
        cell: ({ row }) => {
          const order = row.original;
          return (
            <TableActionMenu
              items={[
                {
                  text: t("actions.viewDetails"),
                  href: `/orders/show/${order.id}`,
                  icon: <Eye className="size-4" aria-hidden="true" />,
                },
                ...(order.status !== "completed"
                  ? [
                      {
                        text: t("actions.markCompleted"),
                        icon: <CheckCircle2 className="size-4" aria-hidden="true" />,
                        onClick: () =>
                          updateStatusMutation.mutate({
                            id: order.id,
                            status: "completed",
                          }),
                      },
                    ]
                  : []),
                {
                  text: t("actions.delete"),
                  icon: <Trash2 className="size-4" aria-hidden="true" />,
                  variant: "destructive" as const,
                  onClick: () => setOrderToDelete(order),
                },
              ]}
            />
          );
        },
      },
    ],
    [i18n.language, isArabic, meta?.current_page, meta?.per_page, page, perPage, t, updateStatusMutation]
  );

  const filterToolbar = (
    <div className="space-y-3">
      <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-wrap items-center gap-2">
          <div className="w-full min-w-0 sm:w-64">
            <UrlSearch placeholder={t("filters.searchPlaceholder")} />
          </div>
          <UrlFilter
            filterKey="status"
            placeholder={t("filters.status")}
            options={statusOptions}
          />
          <UrlFilter
            filterKey="payment_method"
            placeholder={t("filters.paymentMethod")}
            options={paymentOptions}
          />
          <UrlDateRangeFilter fromParam="date_from" toParam="date_to" />
          <ClearFiltersButton
            hasActiveFilters={hasActiveFilters}
            onClear={handleClearFilters}
          />
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => handleExport(orders)}
            disabled={orders.length === 0}
            className="h-9 gap-1.5 rounded-xl text-xs font-medium"
          >
            <Download className="size-3.5" aria-hidden="true" />
            <span>{t("filters.exportCsv")}</span>
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto pb-0.5">
        <DateRangePresetBar fromParam="date_from" toParam="date_to" />
      </div>
    </div>
  );

  return (
    <>
      <DataTable
        columns={columns}
        data={orders}
        isLoading={isLoading}
        meta={meta}
        onPageChange={handlePageChange}
        topContent={filterToolbar}
        emptyMessage={t("table.empty")}
        enableRowSelection
        getRowId={(r) => String(r.id)}
        bulkActions={(selectedRows, clearSelection) => (
          <div className="flex flex-wrap items-center gap-1.5">
            <Button
              type="button"
              size="sm"
              variant="secondary"
              disabled={bulkUpdateMutation.isPending}
              onClick={() => {
                bulkUpdateMutation.mutate(
                  { ids: selectedRows.map((r) => r.id), status: "completed" },
                  { onSuccess: () => clearSelection() }
                );
              }}
              className="h-8 gap-1.5 rounded-lg text-xs"
            >
              <CheckCircle2 className="size-3.5" aria-hidden="true" />
              <span>{t("actions.markCompleted")}</span>
            </Button>

            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => handleExport(selectedRows)}
              className="h-8 gap-1.5 rounded-lg text-xs"
            >
              <Download className="size-3.5" aria-hidden="true" />
              <span>{t("actions.exportSelected")}</span>
            </Button>

            <Button
              type="button"
              size="sm"
              variant="destructive"
              disabled={bulkDeleteMutation.isPending}
              onClick={() => {
                setBulkDeleteIds(selectedRows.map((r) => r.id));
                setBulkClearFn(() => clearSelection);
              }}
              className="h-8 gap-1.5 rounded-lg text-xs"
            >
              <Trash2 className="size-3.5" aria-hidden="true" />
              <span>{t("actions.bulkDelete")}</span>
            </Button>
          </div>
        )}
      />

      <DeleteConfirmDialog
        open={Boolean(orderToDelete)}
        onOpenChange={(open) => {
          if (!open) setOrderToDelete(null);
        }}
        title={t("deleteDialog.title")}
        description={t("deleteDialog.description", {
          orderNumber: orderToDelete?.order_number ?? "",
        })}
        isPending={deleteOrderMutation.isPending}
        onConfirm={() => {
          if (!orderToDelete) return;
          deleteOrderMutation.mutate(orderToDelete.id, {
            onSuccess: () => setOrderToDelete(null),
          });
        }}
      />

      <DeleteConfirmDialog
        open={Boolean(bulkDeleteIds && bulkDeleteIds.length > 0)}
        onOpenChange={(open) => {
          if (!open) {
            setBulkDeleteIds(null);
            setBulkClearFn(null);
          }
        }}
        title={t("deleteDialog.bulkTitle")}
        description={t("deleteDialog.bulkDescription", {
          count: bulkDeleteIds?.length ?? 0,
        })}
        isPending={bulkDeleteMutation.isPending}
        onConfirm={() => {
          if (!bulkDeleteIds || bulkDeleteIds.length === 0) return;
          bulkDeleteMutation.mutate(bulkDeleteIds, {
            onSuccess: () => {
              bulkClearFn?.();
              setBulkDeleteIds(null);
              setBulkClearFn(null);
            },
          });
        }}
      />
    </>
  );
}
