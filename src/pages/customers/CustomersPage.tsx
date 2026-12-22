import { useMemo, type JSX } from "react";
import { Building2, DollarSign, UserCheck, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { KpiStatCard } from "@/components/dashboard/KpiStatCard";
import { PageHeader } from "@/components/layout/PageHeader";
import { CreateCustomerModal } from "@/features/customers/components/CreateCustomerModal";
import { CustomersTable } from "@/features/customers/components/CustomersTable";
import { useCustomers } from "@/features/customers/hooks";

export function CustomersPage(): JSX.Element {
  const { t, i18n } = useTranslation("customers");
  const summaryQuery = useCustomers({ page: 1, per_page: 1 });
  const stats = summaryQuery.data?.stats;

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

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("title")}
        description={t("description")}
        icon={Users}
        breadcrumbs={[
          { label: t("breadcrumbs.home"), to: "/" },
          { label: t("breadcrumbs.customers") },
        ]}
        actions={<CreateCustomerModal />}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiStatCard
          label={t("kpi.totalCustomers")}
          value={
            <span className="tabular-nums">{stats?.total ?? 0}</span>
          }
          hint={t("kpi.totalCustomersHint")}
          icon={Users}
          variant="featured"
          loading={summaryQuery.isLoading}
        />
        <KpiStatCard
          label={t("kpi.activeCustomers")}
          value={
            <span className="tabular-nums">{stats?.active ?? 0}</span>
          }
          hint={t("kpi.activeCustomersHint")}
          icon={UserCheck}
          tone="success"
          loading={summaryQuery.isLoading}
        />
        <KpiStatCard
          label={t("kpi.enterpriseAccounts")}
          value={
            <span className="tabular-nums">{stats?.enterprise ?? 0}</span>
          }
          hint={t("kpi.enterpriseAccountsHint")}
          icon={Building2}
          tone="info"
          loading={summaryQuery.isLoading}
        />
        <KpiStatCard
          label={t("kpi.totalRevenue")}
          value={
            <span className="tabular-nums">
              {currencyFormatter.format(stats?.total_revenue ?? 0)}
            </span>
          }
          hint={t("kpi.totalRevenueHint")}
          icon={DollarSign}
          tone="warning"
          loading={summaryQuery.isLoading}
        />
      </div>

      <CustomersTable />
    </div>
  );
}
