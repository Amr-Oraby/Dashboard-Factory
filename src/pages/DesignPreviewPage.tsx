import { useState, type JSX } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  DollarSign,
  Info,
  Package,
  Palette,
  ShoppingBag,
  Sparkles,
  Ticket,
  Users,
  XCircle,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  ChartCard,
  DonutChart,
  GradientAreaChart,
  PillBarChart,
} from "@/components/charts";
import { DataTable } from "@/components/crud/DataTable";
import { UrlDateRangeFilter } from "@/components/crud/UrlDateRangeFilter";
import { KpiStatCard } from "@/components/dashboard/KpiStatCard";
import {
  EmptyState,
  ErrorState,
  TicketSkeleton,
} from "@/components/dashboard/StateFeedback";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StampBadge } from "@/components/ui/stamp-badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatCurrency } from "@/lib/formatCurrency";
import { toast } from "@/lib/toast";

interface PreviewOrderRow {
  id: string;
  customer: string;
  status: "paid" | "pending" | "shipped" | "cancelled";
  amount: number;
  date: string;
}

const PREVIEW_ROWS: PreviewOrderRow[] = [
  {
    id: "#ORD-4821",
    customer: "Faisal Al-Otaibi",
    status: "shipped",
    amount: 2696.75,
    date: "2026-12-20",
  },
  {
    id: "#ORD-4820",
    customer: "Layla Al-Harbi",
    status: "paid",
    amount: 1240,
    date: "2026-12-19",
  },
  {
    id: "#ORD-4819",
    customer: "Omar Mansour",
    status: "pending",
    amount: 685.5,
    date: "2026-12-18",
  },
  {
    id: "#ORD-4818",
    customer: "Nora Al-Sudairi",
    status: "cancelled",
    amount: 430,
    date: "2026-12-17",
  },
];

const AREA_DATA = [
  { label: "Sat", revenue: 6420, orders: 4800 },
  { label: "Sun", revenue: 7180, orders: 5600 },
  { label: "Mon", revenue: 6890, orders: 5200 },
  { label: "Tue", revenue: 8340, orders: 6700 },
  { label: "Wed", revenue: 9120, orders: 7400 },
  { label: "Thu", revenue: 8760, orders: 6900 },
  { label: "Fri", revenue: 9540, orders: 7900 },
];

const BAR_DATA = [
  { label: "Sat", confirmed: 68, cancelled: 12 },
  { label: "Sun", confirmed: 82, cancelled: 14 },
  { label: "Mon", confirmed: 59, cancelled: 9 },
  { label: "Tue", confirmed: 74, cancelled: 11 },
  { label: "Wed", confirmed: 91, cancelled: 16 },
  { label: "Thu", confirmed: 96, cancelled: 13 },
  { label: "Fri", confirmed: 85, cancelled: 10 },
];

const DONUT_DATA = [
  { name: "Direct", value: 4200, tone: "primary" as const },
  { name: "Mobile App", value: 2850, tone: "info" as const },
  { name: "Partners", value: 1940, tone: "success" as const },
  { name: "Wholesale", value: 1520, tone: "warning" as const },
];

const TOKEN_SWATCHES = [
  { name: "--primary", className: "bg-primary", label: "Primary Accent" },
  { name: "--background", className: "bg-background border", label: "Canvas" },
  { name: "--card", className: "bg-card border", label: "Ticket Surface" },
  { name: "--muted", className: "bg-muted border", label: "Muted Stub" },
  { name: "--success", className: "bg-success", label: "Success" },
  { name: "--warning", className: "bg-warning", label: "Warning" },
  { name: "--info", className: "bg-info", label: "Info" },
  { name: "--destructive", className: "bg-destructive", label: "Destructive" },
];

export function DesignPreviewPage(): JSX.Element {
  const { i18n } = useTranslation("common");
  const isArabic = i18n.language.startsWith("ar");
  const locale = isArabic ? "ar" : "en";
  const [dialogOpen, setDialogOpen] = useState(false);

  const columns: ColumnDef<PreviewOrderRow>[] = [
    {
      accessorKey: "id",
      header: isArabic ? "رقم الطلب" : "Order ID",
      cell: ({ row }) => (
        <span dir="ltr" className="font-mono-id text-xs font-semibold text-primary">
          {row.original.id}
        </span>
      ),
    },
    {
      accessorKey: "customer",
      header: isArabic ? "العميل" : "Customer",
      cell: ({ row }) => (
        <span className="font-medium text-foreground">{row.original.customer}</span>
      ),
    },
    {
      accessorKey: "status",
      header: isArabic ? "الحالة" : "Status",
      cell: ({ row }) => {
        const s = row.original.status;
        if (s === "paid") {
          return (
            <StampBadge icon={CheckCircle2} tone="success">
              {isArabic ? "مدفوع" : "Paid"}
            </StampBadge>
          );
        }
        if (s === "shipped") {
          return (
            <StampBadge icon={Package} tone="info">
              {isArabic ? "في الطريق" : "Shipped"}
            </StampBadge>
          );
        }
        if (s === "pending") {
          return (
            <StampBadge icon={Clock} tone="warning">
              {isArabic ? "قيد الانتظار" : "Pending"}
            </StampBadge>
          );
        }
        return (
          <StampBadge icon={XCircle} tone="destructive">
            {isArabic ? "ملغي" : "Cancelled"}
          </StampBadge>
        );
      },
    },
    {
      accessorKey: "amount",
      header: isArabic ? "الإجمالي" : "Amount",
      cell: ({ row }) => (
        <span
          dir={isArabic ? "rtl" : "ltr"}
          className="font-mono-id font-semibold text-foreground"
        >
          {formatCurrency(row.original.amount, "SAR", locale)}
        </span>
      ),
    },
    {
      accessorKey: "date",
      header: isArabic ? "التاريخ" : "Date",
      cell: ({ row }) => (
        <span dir="ltr" className="font-mono-id text-xs text-muted-foreground">
          {row.original.date}
        </span>
      ),
    },
  ];

  return (
    <div className="min-w-0 space-y-8 pb-10">
      <PageHeader
        title={isArabic ? "معاينة نظام التصميم" : "Ticket Design System Preview"}
        description={
          isArabic
            ? "مرجع موحد للتوكنات والمكونات المشتركة المستوحاة من صفحة تفاصيل الطلب قبل التعميم على باقي الصفحات."
            : "Unified token and shared-component showcase derived from the Order Details boarding-pass language — review before full page migration."
        }
        icon={Ticket}
        badge={
          <StampBadge icon={Sparkles} tone="primary">
            {isArabic ? "للمراجعة" : "Preview"}
          </StampBadge>
        }
      />

      {/* 1. Tokens & Typography */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Palette className="size-4 text-primary" aria-hidden="true" />
          <h2 className="font-display text-lg font-bold text-foreground">
            {isArabic ? "1. التوكنات والألوان والخطوط" : "1. Tokens, Colors & Typography"}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {TOKEN_SWATCHES.map((swatch) => (
            <div
              key={swatch.name}
              className="overflow-hidden rounded-2xl border border-border/80 bg-card text-start shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
            >
              <div className={`h-14 w-full ${swatch.className}`} />
              <div className="p-2.5">
                <p className="truncate text-[11px] font-semibold text-foreground">
                  {swatch.label}
                </p>
                <p dir="ltr" className="font-mono-id truncate text-[10px] text-muted-foreground">
                  {swatch.name}
                </p>
              </div>
            </div>
          ))}
        </div>

        <Card className="rounded-2xl border-border/80 bg-card shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <CardContent className="grid grid-cols-1 gap-5 p-6 md:grid-cols-3">
            <div className="space-y-1">
              <p className="font-mono-id text-[10px] uppercase tracking-wider text-muted-foreground">
                --font-display
              </p>
              <p className="font-display text-2xl font-bold text-foreground">
                {isArabic ? "٢,٦٩٦.٧٥ ر.س" : "2,696.75 SAR"}
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-mono-id text-[10px] uppercase tracking-wider text-muted-foreground">
                --font-sans
              </p>
              <p className="text-sm text-foreground">
                {isArabic
                  ? "نص واضح ومريح للقراءة في الواجهة العربية."
                  : "Clean, legible body copy for dense admin views."}
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-mono-id text-[10px] uppercase tracking-wider text-muted-foreground">
                --font-mono
              </p>
              <p dir="ltr" className="font-mono-id text-sm font-semibold text-primary text-start">
                #ORD-4821 · SMSA-9048127
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* 2. KPI Stat Cards */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-bold text-foreground">
          {isArabic ? "2. بطاقات الإحصائيات" : "2. KPI Stat Cards"}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <KpiStatCard
            variant="featured"
            label={isArabic ? "إجمالي الإيرادات" : "Total Revenue"}
            value={formatCurrency(45231, "SAR", locale, {
              minimumFractionDigits: 0,
              maximumFractionDigits: 0,
            })}
            trend="+12.4%"
            trendDirection="up"
            hint={isArabic ? "مقارنة بالفترة السابقة" : "vs previous period"}
            icon={DollarSign}
          />
          <KpiStatCard
            tone="primary"
            label={isArabic ? "الطلبات النشطة" : "Active Orders"}
            value="342"
            trend="+6.8%"
            trendDirection="up"
            hint={isArabic ? "قيد التجهيز والشحن" : "In transit & packing"}
            icon={ShoppingBag}
          />
          <KpiStatCard
            tone="success"
            label={isArabic ? "العملاء" : "Customers"}
            value="1,284"
            trend="+9.2%"
            trendDirection="up"
            hint={isArabic ? "حسابات جديدة وعائدة" : "New & returning"}
            icon={Users}
          />
          <KpiStatCard
            tone="destructive"
            label={isArabic ? "الطلبات الملغاة" : "Cancelled"}
            value="14"
            trend="-2.1%"
            trendDirection="down"
            hint={isArabic ? "مقارنة بالأسبوع الماضي" : "vs last week"}
            icon={XCircle}
          />
        </div>
      </section>

      {/* 3. Status Badges */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-bold text-foreground">
          {isArabic ? "3. شارات الحالة" : "3. Status Badges"}
        </h2>
        <Card className="rounded-2xl border-border/80 bg-card shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <CardContent className="flex flex-wrap items-center gap-3 p-5">
            <StampBadge icon={Sparkles} tone="primary">
              {isArabic ? "مميز" : "Priority"}
            </StampBadge>
            <StampBadge icon={CheckCircle2} tone="success">
              {isArabic ? "مدفوع ومكتمل" : "Delivered"}
            </StampBadge>
            <StampBadge icon={Clock} tone="warning">
              {isArabic ? "قيد المراجعة" : "Pending"}
            </StampBadge>
            <StampBadge icon={Info} tone="info">
              {isArabic ? "في الطريق" : "In Transit"}
            </StampBadge>
            <StampBadge icon={AlertTriangle} tone="destructive">
              {isArabic ? "ملغي" : "Cancelled"}
            </StampBadge>
            <StampBadge icon={Package} tone="neutral">
              {isArabic ? "مسودة" : "Draft"}
            </StampBadge>
          </CardContent>
        </Card>
      </section>

      {/* 4. Charts with Receipt-Style Tooltips */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-bold text-foreground">
          {isArabic ? "4. الرسوم البيانية وتلميحات الإيصال" : "4. Charts & Receipt Tooltips"}
        </h2>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <ChartCard
              title={isArabic ? "الإيرادات والطلبات" : "Revenue & Orders"}
              description={isArabic ? "مرر المؤشر لعرض تلميح الإيصال" : "Hover for receipt-style tooltip"}
            >
              <GradientAreaChart
                data={AREA_DATA}
                series={[
                  { key: "revenue", label: isArabic ? "الإيرادات" : "Revenue", tone: "primary" },
                  { key: "orders", label: isArabic ? "الطلبات" : "Orders", tone: "info" },
                ]}
                height={230}
              />
            </ChartCard>
          </div>
          <div className="min-w-0 lg:col-span-4">
            <ChartCard
              title={isArabic ? "الحجوزات اليومية" : "Daily Bookings"}
              description={isArabic ? "مقارنة المؤكدة والملغاة" : "Confirmed vs cancelled"}
            >
              <PillBarChart
                data={BAR_DATA}
                series={[
                  { key: "confirmed", label: isArabic ? "مؤكد" : "Confirmed", tone: "primary" },
                  { key: "cancelled", label: isArabic ? "ملغي" : "Cancelled", tone: "warning" },
                ]}
                barSize={9}
                height={230}
              />
            </ChartCard>
          </div>
          <div className="min-w-0 lg:col-span-3">
            <ChartCard
              title={isArabic ? "القنوات" : "Channels"}
              description={isArabic ? "توزيع الإيرادات" : "Share of revenue"}
            >
              <DonutChart
                data={DONUT_DATA}
                centerValue="10.5K"
                height={180}
              />
            </ChartCard>
          </div>
        </div>
      </section>

      {/* 5. Table (Sticky Header + Mobile Cards) */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-bold text-foreground">
          {isArabic
            ? "5. الجداول (رأس ثابت + بطاقات على الجوال)"
            : "5. Data Table (Sticky Header + Mobile Cards)"}
        </h2>
        <DataTable
          columns={columns}
          data={PREVIEW_ROWS}
          meta={{ current_page: 1, last_page: 1, per_page: 10, total: PREVIEW_ROWS.length }}
        />
      </section>

      {/* 6. Controls, Tabs, Dialog, Toast */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-bold text-foreground">
          {isArabic ? "6. عناصر التحكم والحوارات" : "6. Controls, Tabs & Dialogs"}
        </h2>
        <Card className="rounded-2xl border-border/80 bg-card shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">
              {isArabic ? "الأزرار والمدخلات والتبويبات" : "Buttons, Inputs & Tabs"}
            </CardTitle>
            <CardDescription className="text-xs">
              {isArabic ? "ألوان دلالية متوافقة مع الوضع الليلي والنهاري" : "Semantic controls supporting light, dark & RTL"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <Button size="sm" className="rounded-xl">
                {isArabic ? "إجراء رئيسي" : "Primary Action"}
              </Button>
              <Button size="sm" variant="outline" className="rounded-xl">
                {isArabic ? "ثانوي" : "Secondary"}
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="rounded-xl"
                onClick={() =>
                  toast.success(
                    isArabic ? "تم حفظ التغييرات بنجاح" : "Changes saved cleanly",
                  )
                }
              >
                {isArabic ? "إظهار إشعار" : "Trigger Toast"}
              </Button>
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" variant="secondary" className="rounded-xl">
                    {isArabic ? "فتح نافذة" : "Open Dialog"}
                  </Button>
                </DialogTrigger>
                <DialogContent className="rounded-2xl">
                  <DialogHeader className="text-start">
                    <DialogTitle>
                      {isArabic ? "نافذة حوار تجريبية" : "Preview Ticket Dialog"}
                    </DialogTitle>
                    <DialogDescription>
                      {isArabic
                        ? "مبنية باستخدام التوكنات الموحدة مع دعم لوحة المفاتيح."
                        : "Built on unified tokens with full keyboard focus trapping."}
                    </DialogDescription>
                  </DialogHeader>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <Input
                placeholder={isArabic ? "ابحث برقم الطلب..." : "Search order ID..."}
                className="h-9 rounded-xl"
              />
              <Select defaultValue="all">
                <SelectTrigger className="h-9 rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="all">{isArabic ? "كل الحالات" : "All statuses"}</SelectItem>
                  <SelectItem value="paid">{isArabic ? "مدفوع" : "Paid"}</SelectItem>
                  <SelectItem value="shipped">{isArabic ? "في الطريق" : "Shipped"}</SelectItem>
                </SelectContent>
              </Select>
              <UrlDateRangeFilter fromParam="preview_from" toParam="preview_to" />
            </div>

            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="rounded-xl">
                <TabsTrigger value="overview" className="rounded-lg">
                  {isArabic ? "نظرة عامة" : "Overview"}
                </TabsTrigger>
                <TabsTrigger value="manifest" className="rounded-lg">
                  {isArabic ? "البيان" : "Manifest"}
                </TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="pt-3 text-xs text-muted-foreground">
                {isArabic ? "محتوى التبويب الأول." : "First tab preview content."}
              </TabsContent>
              <TabsContent value="manifest" className="pt-3 text-xs text-muted-foreground">
                {isArabic ? "محتوى التبويب الثاني." : "Second tab preview content."}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </section>

      {/* 7. Loading, Empty & Error States */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-bold text-foreground">
          {isArabic ? "7. حالات التحميل والفراغ والخطأ" : "7. Loading, Empty & Error States"}
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <TicketSkeleton rows={3} />
          <EmptyState
            title={isArabic ? "لا توجد رحلات حالياً" : "No shipments yet"}
            description={
              isArabic
                ? "ستظهر الطلبات الجديدة هنا فور إنشائها."
                : "New orders will appear here as soon as they are placed."
            }
          />
          <ErrorState
            title={isArabic ? "تعذر الاتصال" : "Connection failed"}
            description={
              isArabic
                ? "يرجى المحاولة مرة أخرى بعد لحظات."
                : "Please retry in a moment."
            }
            retryLabel={isArabic ? "إعادة المحاولة" : "Retry"}
            onRetry={() =>
              toast.info(isArabic ? "جارٍ إعادة المحاولة..." : "Retrying...")
            }
          />
        </div>
      </section>
    </div>
  );
}
