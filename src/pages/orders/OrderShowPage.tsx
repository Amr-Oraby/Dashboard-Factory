import type { JSX } from "react";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Hash,
  Mail,
  MapPin,
  Package,
  Phone,
  Receipt,
  User,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import { DetailInfoTile } from "@/components/dashboard/DetailInfoTile";
import { PageHeader } from "@/components/layout/PageHeader";
import { ShowPageSkeleton } from "@/components/dashboard/ShowPageSkeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ORDER_STATUS_BADGE_CLASSES } from "@/features/orders/components/OrdersTable";
import { useOrder, useUpdateOrderStatus } from "@/features/orders/hooks";
import type { OrderStatus } from "@/features/orders/types";
import { cn } from "@/lib/utils";

const FULFILLMENT_PROGRESS: Record<OrderStatus, number> = {
  pending: 25,
  processing: 65,
  completed: 100,
  cancelled: 0,
};

function formatCurrency(amount: number, currency: string): string {
  return `${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} ${currency}`;
}

function formatDateTime(iso: string, locale: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString(locale === "ar" ? "ar-SA-u-nu-latn" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function OrderShowPage(): JSX.Element {
  const { id } = useParams();
  const { t, i18n } = useTranslation("orders");
  const isArabic = i18n.language === "ar";
  const { data: order, isLoading, isError } = useOrder(id);
  const updateStatusMutation = useUpdateOrderStatus();

  if (isLoading) {
    return <ShowPageSkeleton />;
  }

  if (isError || !order) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={t("show.notFoundTitle")}
          description={t("show.notFoundDescription")}
          breadcrumbs={[
            { label: t("breadcrumbs.home"), to: "/" },
            { label: t("breadcrumbs.orders"), to: "/orders" },
            { label: t("breadcrumbs.details") },
          ]}
        />
        <Button asChild variant="outline" className="rounded-xl">
          <Link to="/orders">
            <ArrowLeft className="me-1.5 size-4 rtl:rotate-180" aria-hidden="true" />
            {t("actions.backToList")}
          </Link>
        </Button>
      </div>
    );
  }

  const customerName = isArabic ? order.customer_name_ar : order.customer_name_en;
  const customerCity = isArabic ? order.customer_city_ar : order.customer_city_en;
  const shippingAddress = isArabic
    ? order.shipping_address_ar
    : order.shipping_address_en;
  const notes = isArabic ? order.notes_ar : order.notes_en;
  const progressValue = FULFILLMENT_PROGRESS[order.status];

  return (
    <div className="space-y-6">
      <PageHeader
        title={order.order_number}
        description={t("subtitle")}
        breadcrumbs={[
          { label: t("breadcrumbs.home"), to: "/" },
          { label: t("breadcrumbs.orders"), to: "/orders" },
          { label: order.order_number },
        ]}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className={cn(
                "border px-3 py-1 text-xs font-semibold",
                ORDER_STATUS_BADGE_CLASSES[order.status]
              )}
            >
              {t(`status.${order.status}`)}
            </Badge>

            {order.status !== "completed" && order.status !== "cancelled" ? (
              <Button
                type="button"
                size="sm"
                disabled={updateStatusMutation.isPending}
                onClick={() =>
                  updateStatusMutation.mutate({
                    id: order.id,
                    status: "completed",
                  })
                }
                className="h-9 gap-1.5 rounded-xl text-xs"
              >
                <CheckCircle2 className="size-4" aria-hidden="true" />
                <span>{t("actions.markCompleted")}</span>
              </Button>
            ) : null}

            <Button asChild variant="outline" size="sm" className="h-9 rounded-xl text-xs">
              <Link to="/orders">
                <ArrowLeft className="me-1.5 size-3.5 rtl:rotate-180" aria-hidden="true" />
                {t("actions.backToList")}
              </Link>
            </Button>
          </div>
        }
      />

      <Card className="apple-card rounded-2xl border-border/60">
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-base font-semibold">
                {t("show.fulfillmentTitle")}
              </CardTitle>
              <CardDescription className="text-xs">
                {t("show.fulfillmentSubtitle")}
              </CardDescription>
            </div>
            <span className="text-sm font-bold tabular-nums text-primary">
              {progressValue}%
            </span>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <Progress value={progressValue} className="h-2.5" />
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <span className={cn(order.status === "pending" && "font-semibold text-foreground")}>
              {t("show.steps.pending")}
            </span>
            <span className={cn(order.status === "processing" && "font-semibold text-foreground")}>
              {t("show.steps.processing")}
            </span>
            <span className={cn(order.status === "completed" && "font-semibold text-foreground")}>
              {t("show.steps.completed")}
            </span>
          </div>
        </CardContent>
      </Card>

      <Card className="apple-card rounded-2xl border-border/60">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">
            {t("show.infoTitle")}
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <DetailInfoTile
            icon={Hash}
            label={t("show.orderNumber")}
            value={<span className="font-mono tabular-nums">{order.order_number}</span>}
            ltr
            tone="primary"
          />

          <DetailInfoTile
            icon={User}
            label={t("show.customer")}
            value={
              <HoverCard>
                <HoverCardTrigger asChild>
                  <button
                    type="button"
                    className="cursor-pointer font-semibold text-primary underline-offset-4 hover:underline text-start"
                  >
                    {customerName}
                  </button>
                </HoverCardTrigger>
                <HoverCardContent className="w-72 rounded-xl" align="start">
                  <div className="space-y-2.5 text-start">
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {customerName}
                      </p>
                      <p dir="ltr" className="text-xs text-muted-foreground text-start">
                        {order.customer_email}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 border-t border-border/60 pt-2 text-xs">
                      <div>
                        <p className="text-muted-foreground">
                          {t("show.customerSummary.ordersCount")}
                        </p>
                        <p className="font-semibold tabular-nums text-foreground">
                          {order.customer_orders_count}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">
                          {t("show.customerSummary.totalSpent")}
                        </p>
                        <p dir="ltr" className="font-semibold tabular-nums text-foreground text-start">
                          {formatCurrency(order.customer_total_spent, order.currency)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                      <span>{customerCity}</span>
                    </div>
                  </div>
                </HoverCardContent>
              </HoverCard>
            }
            tone="accent"
          />

          <DetailInfoTile
            icon={Phone}
            label={t("show.phone")}
            value={<span className="tabular-nums">{order.customer_phone}</span>}
            ltr
            tone="muted"
          />

          <DetailInfoTile
            icon={Mail}
            label={t("show.email")}
            value={order.customer_email}
            ltr
            tone="muted"
          />

          <DetailInfoTile
            icon={CreditCard}
            label={t("show.paymentMethod")}
            value={t(`payment.${order.payment_method}`)}
            tone="primary"
          />

          <DetailInfoTile
            icon={Receipt}
            label={t("show.grandTotal")}
            value={
              <span className="font-bold tabular-nums">
                {formatCurrency(order.total, order.currency)}
              </span>
            }
            ltr
            tone="accent"
          />

          <DetailInfoTile
            icon={Calendar}
            label={t("show.createdAt")}
            value={<span className="tabular-nums">{formatDateTime(order.created_at, i18n.language)}</span>}
            ltr
            tone="muted"
          />

          <DetailInfoTile
            icon={Clock}
            label={t("show.updatedAt")}
            value={<span className="tabular-nums">{formatDateTime(order.updated_at, i18n.language)}</span>}
            ltr
            tone="muted"
          />

          <DetailInfoTile
            icon={MapPin}
            label={t("show.shippingAddress")}
            value={shippingAddress}
            tone="primary"
          />

          <DetailInfoTile
            icon={Package}
            label={t("show.notes")}
            value={notes || t("show.noNotes")}
            tone="muted"
            className="sm:col-span-2 lg:col-span-3"
          />
        </CardContent>
      </Card>

      <Card className="apple-card overflow-hidden rounded-2xl border-border/60">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">
            {t("show.itemsTitle")}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border/60 bg-muted/30 hover:bg-muted/30">
                  <TableHead className="text-start text-xs font-semibold text-muted-foreground">
                    {t("show.itemName")}
                  </TableHead>
                  <TableHead className="text-start text-xs font-semibold text-muted-foreground">
                    {t("show.sku")}
                  </TableHead>
                  <TableHead className="text-start text-xs font-semibold text-muted-foreground">
                    {t("show.quantity")}
                  </TableHead>
                  <TableHead className="text-start text-xs font-semibold text-muted-foreground">
                    {t("show.unitPrice")}
                  </TableHead>
                  <TableHead className="text-start text-xs font-semibold text-muted-foreground">
                    {t("show.lineTotal")}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {order.items.map((item) => (
                  <TableRow key={item.id} className="border-border/50">
                    <TableCell className="text-start font-medium text-foreground">
                      {isArabic ? item.name_ar : item.name_en}
                    </TableCell>
                    <TableCell className="text-start">
                      <span dir="ltr" className="font-mono text-xs tabular-nums text-muted-foreground">
                        {item.sku}
                      </span>
                    </TableCell>
                    <TableCell className="text-start tabular-nums">
                      {item.quantity}
                    </TableCell>
                    <TableCell className="text-start">
                      <span dir="ltr" className="whitespace-nowrap tabular-nums text-muted-foreground">
                        {formatCurrency(item.unit_price, order.currency)}
                      </span>
                    </TableCell>
                    <TableCell className="text-start">
                      <span dir="ltr" className="whitespace-nowrap font-semibold tabular-nums text-foreground">
                        {formatCurrency(item.total, order.currency)}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="border-t border-border/60 bg-muted/20 p-4 sm:p-5">
            <div className="ms-auto max-w-xs space-y-2 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">{t("show.subtotal")}</span>
                <span dir="ltr" className="font-medium tabular-nums text-foreground">
                  {formatCurrency(order.subtotal, order.currency)}
                </span>
              </div>
              {order.discount > 0 ? (
                <div className="flex items-center justify-between gap-4">
                  <span className="text-muted-foreground">{t("show.discount")}</span>
                  <span dir="ltr" className="font-medium tabular-nums text-emerald-600 dark:text-emerald-400">
                    -{formatCurrency(order.discount, order.currency)}
                  </span>
                </div>
              ) : null}
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">{t("show.tax")}</span>
                <span dir="ltr" className="font-medium tabular-nums text-foreground">
                  {formatCurrency(order.tax, order.currency)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">{t("show.shippingFee")}</span>
                <span dir="ltr" className="font-medium tabular-nums text-foreground">
                  {formatCurrency(order.shipping_fee, order.currency)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-border/60 pt-2 text-base font-bold">
                <span className="text-foreground">{t("show.grandTotal")}</span>
                <span dir="ltr" className="tabular-nums text-primary">
                  {formatCurrency(order.total, order.currency)}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
