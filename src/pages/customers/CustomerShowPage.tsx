import { useMemo, useState, type JSX } from "react";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  CreditCard,
  MessageCircle,
  MoreHorizontal,
  Package,
  Pencil,
  Plus,
  ShoppingBag,
  Trash2,
  TrendingUp,
  UserX,
  XCircle,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ChartCard, GradientAreaChart } from "@/components/charts";
import { DeleteConfirmDialog } from "@/components/crud/DeleteConfirmDialog";
import { KpiStatCard } from "@/components/dashboard/KpiStatCard";
import { ShowPageSkeleton } from "@/components/dashboard/ShowPageSkeleton";
import { EmptyState, ErrorState } from "@/components/dashboard/StateFeedback";
import { PageHeader } from "@/components/layout/PageHeader";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { StampBadge } from "@/components/ui/stamp-badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CustomerActivityTab,
  CustomerNotesTab,
  CustomerOrdersTab,
  CustomerSideRail,
  OrderStatusStamp,
} from "@/features/customers/components/CustomerDetailsPanels";
import { buildMockCustomerExtension } from "@/features/customers/detailsMock";
import {
  useCustomer,
  useDeleteCustomer,
  useToggleCustomerStatus,
} from "@/features/customers/hooks";
import { formatCurrency, formatMoneyNumber } from "@/lib/formatCurrency";
import { toast } from "@/lib/toast";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
}

export function CustomerShowPage(): JSX.Element {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { i18n } = useTranslation("customers");
  const isArabic = (i18n.resolvedLanguage ?? i18n.language ?? "ar").startsWith(
    "ar",
  );
  const locale = isArabic ? "ar" : "en";

  const { data: customer, isLoading, isError, refetch } = useCustomer(id);
  const toggleStatus = useToggleCustomerStatus();
  const deleteCustomer = useDeleteCustomer();

  const [deactivateOpen, setDeactivateOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const ext = useMemo(
    () => (customer ? buildMockCustomerExtension(customer, isArabic) : null),
    [customer, isArabic],
  );

  if (isLoading) {
    return <ShowPageSkeleton />;
  }

  if (isError) {
    return (
      <div className="space-y-6">
        <ErrorState
          title={
            isArabic
              ? "تعذر تحميل بيانات العميل"
              : "Failed to load customer details"
          }
          description={
            isArabic
              ? "حدث خطأ أثناء الاتصال. يرجى المحاولة مرة أخرى."
              : "Something went wrong while fetching this customer."
          }
          retryLabel={isArabic ? "إعادة المحاولة" : "Retry"}
          onRetry={() => void refetch()}
        />
      </div>
    );
  }

  if (!customer || !ext) {
    return (
      <div className="space-y-6">
        <EmptyState
          title={isArabic ? "العميل غير موجود" : "Customer not found"}
          description={
            isArabic
              ? "لم يتم العثور على العميل المطلوب أو ربما تم حذفه."
              : "The requested customer could not be found or was deleted."
          }
          action={
            <Button asChild variant="outline" size="sm" className="rounded-[10px]">
              <Link to="/customers">
                <ArrowLeft className="me-1.5 size-4 rtl:rotate-180" />
                {isArabic ? "العودة للعملاء" : "Back to Customers"}
              </Link>
            </Button>
          }
        />
      </div>
    );
  }

  const displayName = isArabic ? customer.ar.name : customer.en.name;
  const waNumber = customer.phone.replace(/[^\d]/g, "");
  const avgOrderValue =
    customer.orders_count > 0
      ? customer.total_spent / customer.orders_count
      : 0;
  const sinceFormatted = new Date(customer.created_at).toLocaleDateString(
    isArabic ? "ar-SA-u-nu-latn" : "en-US",
    { year: "numeric", month: "short", day: "numeric" },
  );
  const lastOrderLabel = ext.lastOrderDate
    ? new Date(ext.lastOrderDate).toLocaleDateString(
        isArabic ? "ar-SA-u-nu-latn" : "en-US",
        { month: "short", day: "numeric", year: "numeric" },
      )
    : "—";

  const handleToggleConfirm = (nextActive: boolean): void => {
    toggleStatus.mutate(
      { id: customer.id, isActive: nextActive },
      { onSuccess: () => setDeactivateOpen(false) },
    );
  };

  const handleDeleteConfirm = (): void => {
    deleteCustomer.mutate(customer.id, {
      onSuccess: () => {
        setDeleteOpen(false);
        navigate("/customers");
      },
    });
  };

  const handleNewOrder = (): void => {
    toast.info(
      isArabic
        ? "إنشاء طلب جديد غير مرتبط بنقطة نهاية خلفية بعد."
        : "Order creation flow is not connected to a backend endpoint yet.",
    );
  };

  return (
    <div className="min-w-0 space-y-6 pb-24 md:pb-8">
      {/* Breadcrumbs + Header */}
      <PageHeader
        title=""
        breadcrumbs={[
          { label: isArabic ? "لوحة التحكم" : "Dashboard", to: "/" },
          { label: isArabic ? "العملاء" : "Customers", to: "/customers" },
          { label: displayName },
        ]}
        className="space-y-0"
      />

      <div className="flex flex-col gap-5 rounded-2xl border border-border/80 bg-card p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <Avatar className="size-14 shrink-0 border border-border">
            {customer.avatar ? (
              <AvatarImage src={customer.avatar} alt={displayName} />
            ) : null}
            <AvatarFallback className="bg-primary/10 text-base font-bold text-primary">
              {getInitials(displayName)}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 space-y-1.5 text-start">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display truncate text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                {displayName}
              </h1>
              <Badge variant="secondary" className="capitalize">
                {customer.tier}
              </Badge>
              {customer.is_active ? (
                <StampBadge icon={CheckCircle2} tone="success">
                  {isArabic ? "نشط" : "Active"}
                </StampBadge>
              ) : (
                <StampBadge icon={XCircle} tone="destructive">
                  {isArabic ? "غير نشط" : "Inactive"}
                </StampBadge>
              )}
            </div>
            <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <Calendar className="size-3.5" aria-hidden="true" />
              <span>
                {isArabic ? "عميل منذ" : "Customer since"}{" "}
                <span dir="ltr" className="font-mono-id">
                  {sinceFormatted}
                </span>
              </span>
            </p>
          </div>
        </div>

        <div className="hidden flex-wrap items-center gap-2 md:flex">
          <Button
            type="button"
            size="sm"
            onClick={handleNewOrder}
            className="h-9 gap-1.5 rounded-[10px] px-4 text-xs font-semibold"
          >
            <Plus className="size-3.5" aria-hidden="true" />
            <span>{isArabic ? "طلب جديد" : "New Order"}</span>
          </Button>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="h-9 gap-1.5 rounded-[10px] text-xs font-medium"
          >
            <Link to={`/customers/update/${customer.id}`}>
              <Pencil className="size-3.5" aria-hidden="true" />
              <span>{isArabic ? "تعديل" : "Edit"}</span>
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="h-9 gap-1.5 rounded-[10px] text-xs font-medium"
          >
            <a
              href={`https://wa.me/${waNumber}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle className="size-3.5" aria-hidden="true" />
              <span>{isArabic ? "مراسلة" : "Message"}</span>
            </a>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={isArabic ? "المزيد من الإجراءات" : "More actions"}
                className="size-9 rounded-[10px]"
              >
                <MoreHorizontal className="size-4" aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44 rounded-xl">
              <DropdownMenuItem
                onClick={() =>
                  customer.is_active
                    ? setDeactivateOpen(true)
                    : handleToggleConfirm(true)
                }
                className="gap-2 text-xs font-medium"
              >
                <UserX className="size-3.5" aria-hidden="true" />
                <span>
                  {customer.is_active
                    ? isArabic
                      ? "تعطيل الحساب"
                      : "Deactivate"
                    : isArabic
                      ? "تفعيل الحساب"
                      : "Activate"}
                </span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => setDeleteOpen(true)}
                className="gap-2 text-xs font-medium text-destructive focus:text-destructive"
              >
                <Trash2 className="size-3.5" aria-hidden="true" />
                <span>{isArabic ? "حذف العميل" : "Delete"}</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* 4 Equal KPI Stats (2x2 on mobile, 4-up on desktop) */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiStatCard
          label={isArabic ? "إجمالي الإنفاق" : "Total Spend"}
          value={
            <span dir={isArabic ? "rtl" : "ltr"}>
              {formatCurrency(customer.total_spent, "SAR", locale, {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              })}
            </span>
          }
          icon={CreditCard}
          tone="primary"
        />
        <KpiStatCard
          label={isArabic ? "إجمالي الطلبات" : "Total Orders"}
          value={formatMoneyNumber(customer.orders_count, locale, {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
          })}
          icon={ShoppingBag}
          tone="info"
        />
        <KpiStatCard
          label={isArabic ? "متوسط قيمة الطلب" : "Avg. Order Value"}
          value={
            <span dir={isArabic ? "rtl" : "ltr"}>
              {formatCurrency(avgOrderValue, "SAR", locale, {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              })}
            </span>
          }
          icon={TrendingUp}
          tone="success"
        />
        <KpiStatCard
          label={isArabic ? "آخر طلب" : "Last Order"}
          value={
            <span dir="ltr" className="text-lg sm:text-xl">
              {lastOrderLabel}
            </span>
          }
          icon={Calendar}
          tone="warning"
        />
      </div>

      {/* Two-column Body (~68% main / ~32% side) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <Tabs defaultValue="overview" className="space-y-5">
            <div className="overflow-x-auto pb-1">
              <TabsList className="inline-flex h-10 w-max min-w-full justify-start gap-1 rounded-xl bg-muted/60 p-1 sm:w-auto sm:min-w-0">
                <TabsTrigger value="overview" className="rounded-lg px-3.5 text-xs font-medium">
                  {isArabic ? "نظرة عامة" : "Overview"}
                </TabsTrigger>
                <TabsTrigger value="orders" className="rounded-lg px-3.5 text-xs font-medium">
                  {isArabic ? "الطلبات" : "Orders"} ({ext.orders.length})
                </TabsTrigger>
                <TabsTrigger value="activity" className="rounded-lg px-3.5 text-xs font-medium">
                  {isArabic ? "النشاط" : "Activity"}
                </TabsTrigger>
                <TabsTrigger value="notes" className="rounded-lg px-3.5 text-xs font-medium">
                  {isArabic ? "الملاحظات" : "Notes"}
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="overview" className="space-y-5">
              <ChartCard
                title={isArabic ? "الإنفاق خلال آخر 12 شهراً" : "Spending (Last 12 Months)"}
                description={isArabic ? "بيانات تجريبية حتى ربط سجل الفواتير" : "Mock series until order history API is linked"}
              >
                <GradientAreaChart
                  data={ext.spending12m}
                  series={[
                    {
                      key: "spend",
                      label: isArabic ? "الإنفاق" : "Spend",
                      tone: "primary",
                    },
                  ]}
                  height={230}
                  valueFormatter={(v) =>
                    formatCurrency(v, "SAR", locale, {
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 0,
                    })
                  }
                />
              </ChartCard>

              {/* 5 Recent Orders */}
              <Card className="rounded-2xl border-border/80 bg-card shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                <CardHeader className="flex flex-row items-center justify-between pb-3">
                  <CardTitle className="text-sm font-semibold">
                    {isArabic ? "أحدث 5 طلبات" : "5 Recent Orders"}
                  </CardTitle>
                  <span className="text-[11px] text-muted-foreground">
                    {isArabic ? "بيانات تجريبية" : "Mock"}
                  </span>
                </CardHeader>
                <CardContent className="divide-y divide-border/50 p-0 px-5 pb-2">
                  {ext.orders.slice(0, 5).length === 0 ? (
                    <p className="py-8 text-center text-xs text-muted-foreground">
                      {isArabic ? "لا توجد طلبات لهذا العميل بعد." : "No orders for this customer yet."}
                    </p>
                  ) : (
                    ext.orders.slice(0, 5).map((order) => (
                      <Link
                        key={order.id}
                        to={`/orders/show/${order.id}`}
                        className="flex flex-wrap items-center justify-between gap-3 py-3 transition-colors hover:bg-muted/25"
                      >
                        <div className="min-w-0 text-start">
                          <p dir="ltr" className="font-mono-id text-xs font-semibold text-primary">
                            {order.orderNumber}
                          </p>
                          <p dir="ltr" className="font-mono-id text-[11px] text-muted-foreground">
                            {order.date}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <OrderStatusStamp status={order.status} isArabic={isArabic} />
                          <span dir={isArabic ? "rtl" : "ltr"} className="min-w-[84px] text-end font-mono-id text-xs font-semibold text-foreground">
                            {formatCurrency(order.total, "SAR", locale)}
                          </span>
                        </div>
                      </Link>
                    ))
                  )}
                </CardContent>
              </Card>

              {/* Most Purchased Products */}
              <Card className="rounded-2xl border-border/80 bg-card shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                <CardHeader className="flex flex-row items-center justify-between pb-3">
                  <CardTitle className="text-sm font-semibold">
                    {isArabic ? "المنتجات الأكثر شراءً" : "Most Purchased Products"}
                  </CardTitle>
                  <span className="text-[11px] text-muted-foreground">
                    {isArabic ? "بيانات تجريبية" : "Mock"}
                  </span>
                </CardHeader>
                <CardContent className="divide-y divide-border/50 p-0 px-5 pb-2">
                  {ext.topProducts.length === 0 ? (
                    <p className="py-8 text-center text-xs text-muted-foreground">
                      {isArabic ? "لا توجد مشتريات بعد." : "No purchases yet."}
                    </p>
                  ) : (
                    ext.topProducts.map((prod) => (
                      <div
                        key={prod.id}
                        className="flex items-center justify-between gap-3 py-3"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                            <Package className="size-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0 text-start">
                            <p className="truncate text-sm font-medium text-foreground">
                              {isArabic ? prod.nameAr : prod.nameEn}
                            </p>
                            <p className="text-xs text-muted-foreground tabular-nums">
                              {prod.units} {isArabic ? "وحدات" : "units"}
                            </p>
                          </div>
                        </div>
                        <span dir={isArabic ? "rtl" : "ltr"} className="font-mono-id text-xs font-semibold text-foreground">
                          {formatCurrency(prod.total, "SAR", locale, {
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 0,
                          })}
                        </span>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="orders">
              <CustomerOrdersTab orders={ext.orders} isArabic={isArabic} />
            </TabsContent>

            <TabsContent value="activity">
              <CustomerActivityTab items={ext.activity} isArabic={isArabic} />
            </TabsContent>

            <TabsContent value="notes">
              <CustomerNotesTab
                initialNotes={ext.initialNotes}
                isArabic={isArabic}
              />
            </TabsContent>
          </Tabs>
        </div>

        <div className="min-w-0 lg:col-span-4">
          <CustomerSideRail
            customer={customer}
            ext={ext}
            isArabic={isArabic}
            isToggling={toggleStatus.isPending}
            onToggleActive={(next) =>
              next ? handleToggleConfirm(true) : setDeactivateOpen(true)
            }
          />
        </div>
      </div>

      {/* Sticky Mobile Primary Action */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-border bg-card/95 p-3 backdrop-blur-md md:hidden">
        <Button
          type="button"
          onClick={handleNewOrder}
          className="h-10 flex-1 gap-1.5 rounded-[10px] text-xs font-semibold"
        >
          <Plus className="size-4" aria-hidden="true" />
          <span>{isArabic ? "طلب جديد" : "New Order"}</span>
        </Button>
        <Button
          asChild
          variant="outline"
          size="icon"
          aria-label={isArabic ? "تعديل" : "Edit"}
          className="size-10 shrink-0 rounded-[10px]"
        >
          <Link to={`/customers/update/${customer.id}`}>
            <Pencil className="size-4" />
          </Link>
        </Button>
        <Button
          asChild
          variant="outline"
          size="icon"
          aria-label={isArabic ? "مراسلة" : "Message"}
          className="size-10 shrink-0 rounded-[10px]"
        >
          <a href={`https://wa.me/${waNumber}`} target="_blank" rel="noreferrer">
            <MessageCircle className="size-4" />
          </a>
        </Button>
      </div>

      {/* Deactivate confirmation */}
      <AlertDialog open={deactivateOpen} onOpenChange={setDeactivateOpen}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader className="text-start">
            <AlertDialogTitle>
              {isArabic ? "تعطيل حساب العميل؟" : "Deactivate customer?"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {isArabic
                ? `هل أنت متأكد من تعطيل حساب ${displayName}؟ يمكنك إعادة تفعيله لاحقاً.`
                : `Are you sure you want to deactivate ${displayName}? You can reactivate them anytime.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-[10px]">
              {isArabic ? "إلغاء" : "Cancel"}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => handleToggleConfirm(false)}
              className="rounded-[10px] bg-warning text-warning-foreground hover:bg-warning/90"
            >
              {isArabic ? "نعم، تعطيل" : "Deactivate"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete confirmation */}
      <DeleteConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title={isArabic ? "حذف العميل نهائياً؟" : "Delete customer?"}
        description={
          isArabic
            ? `سيتم حذف حساب ${displayName} ولا يمكن التراجع عن هذا الإجراء.`
            : `This will permanently delete ${displayName}. This action cannot be undone.`
        }
        isPending={deleteCustomer.isPending}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}
