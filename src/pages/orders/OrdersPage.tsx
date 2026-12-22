import type { JSX } from "react";
import {
  CheckCircle2,
  Clock,
  DollarSign,
  ShoppingBag,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { KpiStatCard } from "@/components/dashboard/KpiStatCard";
import { PageHeader } from "@/components/layout/PageHeader";
import {
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { OrdersTable } from "@/features/orders/components/OrdersTable";
import { useOrders } from "@/features/orders/hooks";
import { formatCurrency } from "@/lib/formatCurrency";

export function OrdersPage(): JSX.Element {
  const { t, i18n } = useTranslation("orders");
  const { data } = useOrders({ page: 1, per_page: 10 });
  const summary = data?.summary;

  const formattedRevenue = formatCurrency(
    summary?.total_revenue ?? 0,
    "SAR",
    i18n.language,
    { minimumFractionDigits: 0, maximumFractionDigits: 0 },
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("title")}
        description={t("subtitle")}
        breadcrumbs={[
          { label: t("breadcrumbs.home"), to: "/" },
          { label: t("breadcrumbs.orders") },
        ]}
      />

      <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StaggerItem>
          <KpiStatCard
            label={t("kpi.totalOrders")}
            value={summary?.total_orders ?? 0}
            icon={ShoppingBag}
            tone="primary"
          />
        </StaggerItem>
        <StaggerItem>
          <KpiStatCard
            label={t("kpi.totalRevenue")}
            value={formattedRevenue}
            icon={DollarSign}
            tone="info"
          />
        </StaggerItem>
        <StaggerItem>
          <KpiStatCard
            label={t("kpi.pendingOrders")}
            value={summary?.pending_count ?? 0}
            icon={Clock}
            tone="warning"
          />
        </StaggerItem>
        <StaggerItem>
          <KpiStatCard
            label={t("kpi.completedOrders")}
            value={summary?.completed_count ?? 0}
            icon={CheckCircle2}
            tone="success"
          />
        </StaggerItem>
      </StaggerGroup>

      <OrdersTable />
    </div>
  );
}
