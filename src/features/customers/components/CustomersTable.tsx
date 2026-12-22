import { useMemo, useState, type JSX } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { ClearFiltersButton } from "@/components/crud/ClearFiltersButton";
import { DataTable, getRowIndex } from "@/components/crud/DataTable";
import { DeleteConfirmDialog } from "@/components/crud/DeleteConfirmDialog";
import { StatusToggle } from "@/components/crud/StatusToggle";
import { TableActionMenu } from "@/components/crud/TableActionMenu";
import { UrlFilter } from "@/components/crud/UrlFilter";
import { UrlSearch } from "@/components/crud/UrlSearch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  useCustomers,
  useDeleteCustomer,
  useToggleCustomerStatus,
} from "../hooks";
import type { Customer, CustomerTier } from "../types";

const TIER_BADGE_CLASSES: Record<CustomerTier, string> = {
  enterprise: "border-primary/25 bg-primary/10 text-primary",
  pro: "border-info/25 bg-info/10 text-info",
  standard: "border-border bg-muted text-muted-foreground",
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return "?";
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
}

export function CustomersTable(): JSX.Element {
  const { t, i18n } = useTranslation("customers");
  const [searchParams, setSearchParams] = useSearchParams();
  const [deleteTarget, setDeleteTarget] = useState<Customer | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const page = Number(searchParams.get("page") ?? "1") || 1;
  const search = searchParams.get("search") ?? "";
  const rawTier = searchParams.get("tier") ?? "";
  const tier: CustomerTier | "" =
    rawTier === "enterprise" || rawTier === "pro" || rawTier === "standard"
      ? rawTier
      : "";
  const rawStatus = searchParams.get("is_active") ?? "";
  const isActiveFilter: "true" | "false" | "" =
    rawStatus === "true" || rawStatus === "false" ? rawStatus : "";

  const hasActiveFilters = Boolean(search || tier || isActiveFilter);

  const query = useCustomers({
    page,
    per_page: 8,
    search,
    tier,
    is_active: isActiveFilter,
  });

  const deleteCustomer = useDeleteCustomer();
  const toggleStatus = useToggleCustomerStatus();

  const isArabic = i18n.language.startsWith("ar");
  const currencyFormatter = useMemo(
    () =>
      new Intl.NumberFormat(isArabic ? "ar-SA" : "en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }),
    [isArabic],
  );

  const handlePageChange = (nextPage: number): void => {
    const next = new URLSearchParams(searchParams);
    next.set("page", String(nextPage));
    setSearchParams(next);
  };

  const handleClearFilters = (): void => {
    const next = new URLSearchParams(searchParams);
    next.delete("search");
    next.delete("tier");
    next.delete("is_active");
    next.set("page", "1");
    setSearchParams(next);
  };

  const handleToggle = (customer: Customer, checked: boolean): void => {
    setTogglingId(customer.id);
    toggleStatus.mutate(
      { id: customer.id, isActive: checked },
      {
        onSettled: () => setTogglingId(null),
      },
    );
  };

  const handleConfirmDelete = (): void => {
    if (!deleteTarget) {
      return;
    }
    deleteCustomer.mutate(deleteTarget.id, {
      onSuccess: () => setDeleteTarget(null),
    });
  };

  const columns = useMemo<ColumnDef<Customer>[]>(() => {
    const currentPage = query.data?.meta.current_page ?? page;
    const perPage = query.data?.meta.per_page ?? 8;

    return [
      {
        id: "index",
        header: t("table.index"),
        cell: ({ row }) => (
          <span className="tabular-nums text-xs text-muted-foreground">
            {getRowIndex(currentPage, perPage, row.index)}
          </span>
        ),
      },
      {
        id: "customer",
        header: t("table.customer"),
        cell: ({ row }) => {
          const customer = row.original;
          const localizedName = isArabic ? customer.ar.name : customer.en.name;
          return (
            <div className="flex items-center gap-3 text-start">
              <Avatar className="size-9 shrink-0 border border-border/60">
                {customer.avatar ? (
                  <AvatarImage src={customer.avatar} alt={localizedName} />
                ) : null}
                <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                  {getInitials(localizedName)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">
                  {localizedName}
                </p>
                <p
                  dir="ltr"
                  className="truncate text-xs text-muted-foreground text-start"
                >
                  {customer.email}
                </p>
              </div>
            </div>
          );
        },
      },
      {
        id: "phone",
        header: t("table.phone"),
        cell: ({ row }) => (
          <span
            dir="ltr"
            className="inline-block tabular-nums text-sm text-muted-foreground"
          >
            {row.original.phone}
          </span>
        ),
      },
      {
        id: "tier",
        header: t("table.tier"),
        cell: ({ row }) => {
          const customerTier = row.original.tier;
          return (
            <Badge
              variant="outline"
              className={cn(
                "font-medium",
                TIER_BADGE_CLASSES[customerTier],
              )}
            >
              {t(`tiers.${customerTier}`)}
            </Badge>
          );
        },
      },
      {
        id: "orders_count",
        header: t("table.orders"),
        cell: ({ row }) => (
          <span className="tabular-nums text-sm font-medium text-foreground">
            {row.original.orders_count}
          </span>
        ),
      },
      {
        id: "total_spent",
        header: t("table.totalSpent"),
        cell: ({ row }) => (
          <span className="tabular-nums text-sm font-medium text-foreground">
            {currencyFormatter.format(row.original.total_spent)}
          </span>
        ),
      },
      {
        id: "status",
        header: t("table.status"),
        cell: ({ row }) => {
          const customer = row.original;
          return (
            <div className="flex items-center gap-2">
              <StatusToggle
                checked={customer.is_active}
                onCheckedChange={(checked) => handleToggle(customer, checked)}
                isPending={toggleStatus.isPending && togglingId === customer.id}
                ariaLabel={t("status.toggle")}
              />
              <span
                className={cn(
                  "text-xs font-medium",
                  customer.is_active
                    ? "text-success"
                    : "text-muted-foreground",
                )}
              >
                {customer.is_active ? t("status.active") : t("status.inactive")}
              </span>
            </div>
          );
        },
      },
      {
        id: "actions",
        header: t("table.actions"),
        cell: ({ row }) => {
          const customer = row.original;
          return (
            <TableActionMenu
              items={[
                {
                  text: t("actions.view"),
                  href: `/customers/show/${customer.id}`,
                  icon: <Eye className="size-4 me-2" aria-hidden="true" />,
                },
                {
                  text: t("actions.edit"),
                  href: `/customers/update/${customer.id}`,
                  icon: <Pencil className="size-4 me-2" aria-hidden="true" />,
                  permission: "update-customers",
                },
                {
                  text: t("actions.delete"),
                  onClick: () => setDeleteTarget(customer),
                  icon: <Trash2 className="size-4 me-2" aria-hidden="true" />,
                  permission: "delete-customers",
                  variant: "destructive",
                },
              ]}
            />
          );
        },
      },
    ];
  }, [
    t,
    isArabic,
    currencyFormatter,
    page,
    query.data?.meta.current_page,
    query.data?.meta.per_page,
    toggleStatus.isPending,
    togglingId,
  ]);

  if (query.isError) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-destructive/30 bg-card p-8 text-center">
        <p className="text-sm font-medium text-destructive">
          {t("table.error")}
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => void query.refetch()}
        >
          {t("actions.retry")}
        </Button>
      </div>
    );
  }

  return (
    <>
      <DataTable
        columns={columns}
        data={query.data?.data ?? []}
        isLoading={query.isLoading}
        meta={query.data?.meta}
        onPageChange={handlePageChange}
        emptyMessage={t("table.empty")}
        getRowId={(row) => row.id}
        topContent={
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="w-full sm:w-72">
              <UrlSearch
                paramKey="search"
                placeholder={t("filters.searchPlaceholder")}
              />
            </div>

            <UrlFilter
              filterKey="tier"
              placeholder={t("filters.tierPlaceholder")}
              options={[
                { label: t("tiers.enterprise"), value: "enterprise" },
                { label: t("tiers.pro"), value: "pro" },
                { label: t("tiers.standard"), value: "standard" },
              ]}
            />

            <UrlFilter
              filterKey="is_active"
              placeholder={t("filters.statusPlaceholder")}
              options={[
                { label: t("filters.active"), value: "true" },
                { label: t("filters.inactive"), value: "false" },
              ]}
            />

            <ClearFiltersButton
              hasActiveFilters={hasActiveFilters}
              onClear={handleClearFilters}
            />
          </div>
        }
      />

      <DeleteConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) {
            setDeleteTarget(null);
          }
        }}
        onConfirm={handleConfirmDelete}
        isPending={deleteCustomer.isPending}
        title={t("deleteDialog.title")}
        description={t("deleteDialog.description")}
      />
    </>
  );
}
