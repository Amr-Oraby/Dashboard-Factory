import { useState, type JSX } from"react";
import { ArrowLeft, AlertCircle } from"lucide-react";
import { useTranslation } from"react-i18next";
import { Link, useParams } from"react-router-dom";
import { ShowPageSkeleton } from"@/components/dashboard/ShowPageSkeleton";
import { Button } from"@/components/ui/button";
import { CustomerPassportCard } from "@/features/orders/components/journey/CustomerPassportCard";
import { JourneyTimeline } from "@/features/orders/components/journey/JourneyTimeline";
import {
  MOCK_JOURNEY_ORDER,
  type JourneyActivityEntry,
  type JourneyOrderData,
} from "@/features/orders/components/journey/mockJourneyData";
import { OrderActionDialog } from "@/features/orders/components/journey/OrderActionDialog";
import { OrderItemsList } from "@/features/orders/components/journey/OrderItemsList";
import { OrderTicketHero } from"@/features/orders/components/journey/OrderTicketHero";
import { ShippingMapCard } from"@/features/orders/components/journey/ShippingMapCard";
import { TornPaperReceipt } from"@/features/orders/components/journey/TornPaperReceipt";
import { useOrder } from"@/features/orders/hooks";
import { toast } from"@/lib/toast";

function mapOrderToJourney(
  apiOrder: ReturnType<typeof useOrder>["data"],
  fallbackId?: string,
): JourneyOrderData {
  if (!apiOrder) {
    return fallbackId
      ? {
          ...MOCK_JOURNEY_ORDER,
          id: fallbackId,
          orderNumber: `#${fallbackId.replace(/^#/,"")}`,
        }
      : MOCK_JOURNEY_ORDER;
  }

  const stepByStatus: Record<string, number> = {
    pending: 0,
    processing: 2,
    completed: 4,
    cancelled: 1,
  };
  const currentStepIndex = stepByStatus[apiOrder.status] ?? 2;

  return {
    ...MOCK_JOURNEY_ORDER,
    id: String(apiOrder.id),
    orderNumber: apiOrder.order_number,
    placedAt: apiOrder.created_at,
    currency: apiOrder.currency ||"SAR",
    currentStepIndex,
    isCancelled: apiOrder.status ==="cancelled",
    paymentStatus: apiOrder.status ==="cancelled" ?"refunded" :"paid",
    subtotal: apiOrder.subtotal,
    discount: apiOrder.discount,
    shippingFee: apiOrder.shipping_fee,
    tax: apiOrder.tax,
    total: apiOrder.total,
    items: apiOrder.items.map((item, idx) => ({
      id: String(item.id),
      nameAr: item.name_ar,
      nameEn: item.name_en,
      variantAr: MOCK_JOURNEY_ORDER.items[idx]?.variantAr ??"إصدار قياسي",
      variantEn: MOCK_JOURNEY_ORDER.items[idx]?.variantEn ??"Standard Edition",
      sku: item.sku,
      quantity: item.quantity,
      unitPrice: item.unit_price,
      imageUrl:"",
      accentBg: MOCK_JOURNEY_ORDER.items[idx % MOCK_JOURNEY_ORDER.items.length]?.accentBg ??"var(--muted)",
    })),
    customer: {
      ...MOCK_JOURNEY_ORDER.customer,
      nameAr: apiOrder.customer_name_ar,
      nameEn: apiOrder.customer_name_en,
      initials: (apiOrder.customer_name_en ||"CO")
        .split(/\s+/)
        .slice(0, 2)
        .map((p) => p[0] ??"")
        .join("")
        .toUpperCase(),
      email: apiOrder.customer_email,
      phone: apiOrder.customer_phone,
      whatsapp: apiOrder.customer_phone.replace(/[^\d]/g,""),
      totalOrders: apiOrder.customer_orders_count,
      lifetimeSpend: apiOrder.customer_total_spent,
    },
    shipping: {
      ...MOCK_JOURNEY_ORDER.shipping,
      addressAr: apiOrder.shipping_address_ar,
      addressEn: apiOrder.shipping_address_en,
      cityAr: apiOrder.customer_city_ar,
      cityEn: apiOrder.customer_city_en,
    },
    billing: {
      ...MOCK_JOURNEY_ORDER.billing,
      addressAr: apiOrder.shipping_address_ar,
      addressEn: apiOrder.shipping_address_en,
    },
  };
}

export function OrderShowPage(): JSX.Element {
  const { id } = useParams<{ id: string }>();
  const { i18n } = useTranslation("orders");
  const isArabic = i18n.language.startsWith("ar");

  const { data: apiOrder, isLoading, isError, refetch } = useOrder(id);

  const [overrideState, setOverrideState] = useState<{
    stepIndex?: number;
    isCancelled?: boolean;
    isRefunded?: boolean;
    paymentStatus?: JourneyOrderData["paymentStatus"];
    extraActivity: JourneyActivityEntry[];
  }>({ extraActivity: [] });

  const [refundOpen, setRefundOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);

  if (isLoading) {
    return <ShowPageSkeleton />;
  }

  if (isError) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center justify-center gap-4 rounded-3xl border border-border bg-card p-10 text-center">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
          <AlertCircle className="size-6" aria-hidden="true" />
        </span>
        <div className="space-y-1">
          <h1 className="text-lg font-bold text-foreground">
            {isArabic ?"تعذر تحميل تفاصيل الطلب" :"Couldn't load order details"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {isArabic
              ?"حدث خطأ أثناء جلب بيانات الرحلة. يرجى المحاولة مرة أخرى."
              :"Something went wrong while fetching this order journey. Please try again."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            onClick={() => void refetch()}
            className="rounded-xl bg-primary text-xs font-semibold text-white hover:bg-primary/90"
          >
            {isArabic ?"إعادة المحاولة" :"Retry"}
          </Button>
          <Button asChild variant="outline" className="rounded-xl text-xs">
            <Link to="/orders">
              <ArrowLeft className="me-1.5 size-3.5 rtl:rotate-180" aria-hidden="true" />
              {isArabic ?"العودة للطلبات" :"Back to Orders"}
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const baseOrder = mapOrderToJourney(apiOrder, id);
  const effectiveStep = overrideState.stepIndex ?? baseOrder.currentStepIndex;
  const effectiveCancelled = overrideState.isCancelled ?? baseOrder.isCancelled;
  const effectiveRefunded = overrideState.isRefunded ?? baseOrder.isRefunded;
  const effectivePaymentStatus =
    overrideState.paymentStatus ?? baseOrder.paymentStatus;

  const order: JourneyOrderData = {
    ...baseOrder,
    currentStepIndex: effectiveStep,
    isCancelled: effectiveCancelled,
    isRefunded: effectiveRefunded,
    paymentStatus: effectivePaymentStatus,
    steps: baseOrder.steps.map((step, idx) => ({
      ...step,
      timestamp:
        idx <= effectiveStep
          ? step.timestamp ?? new Date().toISOString()
          : null,
    })),
    activity: [...overrideState.extraActivity, ...baseOrder.activity],
  };

  const canAdvance = !order.isCancelled && order.currentStepIndex < order.steps.length - 1;

  const handleAdvanceStatus = (): void => {
    if (!canAdvance) return;
    const nextStepIndex = order.currentStepIndex + 1;
    const step = order.steps[nextStepIndex];
    const now = new Date().toISOString();

    setOverrideState((prev) => ({
      ...prev,
      stepIndex: nextStepIndex,
      extraActivity: [
        {
          id: `act-${Date.now()}`,
          authorAr:"المدير",
          authorEn:"Admin",
          messageAr: `تم تحديث مرحلة الرحلة إلى: ${step.labelAr}.`,
          messageEn: `Order journey advanced to: ${step.labelEn}.`,
          timestamp: now,
          kind: nextStepIndex >= 3 ?"shipping" :"system",
        },
        ...prev.extraActivity,
      ],
    }));

    toast.success(
      isArabic
        ? `تم التحديث إلى ${step.labelAr}`
        : `Updated status to ${step.labelEn}`,
    );
  };

  const handleConfirmRefund = (): void => {
    const now = new Date().toISOString();
    setOverrideState((prev) => ({
      ...prev,
      isRefunded: true,
      paymentStatus:"refunded",
      extraActivity: [
        {
          id: `ref-${Date.now()}`,
          authorAr:"قسم المدفوعات",
          authorEn:"Billing Desk",
          messageAr:"تم إصدار استرداد كامل للمبلغ إلى وسيلة الدفع الأصلية.",
          messageEn:"Full refund issued back to the original payment method.",
          timestamp: now,
          kind:"payment",
        },
        ...prev.extraActivity,
      ],
    }));
    setRefundOpen(false);
    toast.success(isArabic ?"تم استرداد المبلغ بنجاح" :"Refund issued");
  };

  const handleConfirmCancel = (): void => {
    const now = new Date().toISOString();
    setOverrideState((prev) => ({
      ...prev,
      isCancelled: true,
      extraActivity: [
        {
          id: `can-${Date.now()}`,
          authorAr:"المدير",
          authorEn:"Admin",
          messageAr:"تم إلغاء الطلب وإيقاف مسار الشحن.",
          messageEn:"Order cancelled and shipping route halted.",
          timestamp: now,
          kind:"system",
        },
        ...prev.extraActivity,
      ],
    }));
    setCancelOpen(false);
    toast.success(isArabic ?"تم إلغاء الطلب" :"Order cancelled");
  };

  return (
    <div className="min-w-0 bg-background p-4 sm:p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Back Breadcrumb */}
        <div className="flex items-center justify-between gap-3 print:hidden">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="h-9 gap-1.5 rounded-full px-3 text-xs font-semibold text-foreground/75 hover:bg-card hover:text-foreground"
          >
            <Link to="/orders">
              <ArrowLeft
                className="size-3.5 rtl:rotate-180"
                aria-hidden="true"
              />
              <span>{isArabic ?"العودة إلى الطلبات" :"Back to Orders"}</span>
            </Link>
          </Button>
          <span
            dir="ltr"
            className="font-mono text-[11px] font-medium text-muted-foreground"
          >
            ORDERS / {order.orderNumber}
          </span>
        </div>

        {/* 1. Hero Boarding-Pass Order Ticket */}
        <OrderTicketHero
          order={order}
          isArabic={isArabic}
          canAdvance={canAdvance}
          onAdvanceStatus={handleAdvanceStatus}
          onPrint={() => window.print()}
          onRequestRefund={() => setRefundOpen(true)}
          onRequestCancel={() => setCancelOpen(true)}
        />

        {/* 2. Journey Timeline */}
        <JourneyTimeline
          steps={order.steps}
          currentStepIndex={order.currentStepIndex}
          isCancelled={order.isCancelled}
          isArabic={isArabic}
        />

        {/* 3 & 4. Main Column (≈65%) + Side Column (≈35%) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-6 lg:col-span-8">
            <OrderItemsList
              items={order.items}
              currency={order.currency}
              isArabic={isArabic}
            />
            <TornPaperReceipt
              subtotal={order.subtotal}
              discount={order.discount}
              shippingFee={order.shippingFee}
              tax={order.tax}
              total={order.total}
              currency={order.currency}
              isArabic={isArabic}
            />
          </div>

          <aside className="min-w-0 space-y-6 lg:col-span-4">
            <CustomerPassportCard
              customer={order.customer}
              currency={order.currency}
              isArabic={isArabic}
            />
            <ShippingMapCard shipping={order.shipping} isArabic={isArabic} />
          </aside>
        </div>
      </div>

      {/* Confirmation Dialogs */}
      <OrderActionDialog
        open={refundOpen}
        onOpenChange={setRefundOpen}
        title={isArabic ?"تأكيد استرداد المبلغ" :"Confirm Refund"}
        description={
          isArabic
            ? `هل أنت متأكد من استرداد كامل مبلغ الطلب ${order.orderNumber}؟ لا يمكن التراجع عن هذا الإجراء.`
            : `Are you sure you want to issue a full refund for ${order.orderNumber}? This action cannot be undone.`
        }
        confirmLabel={isArabic ?"نعم، استرداد المبلغ" :"Issue Refund"}
        cancelLabel={isArabic ?"إلغاء" :"Cancel"}
        onConfirm={handleConfirmRefund}
      />

      <OrderActionDialog
        open={cancelOpen}
        onOpenChange={setCancelOpen}
        title={isArabic ?"تأكيد إلغاء الطلب" :"Confirm Cancellation"}
        description={
          isArabic
            ? `هل أنت متأكد من إلغاء الطلب ${order.orderNumber} وإيقاف الشحنة؟`
            : `Are you sure you want to cancel ${order.orderNumber} and halt shipping?`
        }
        confirmLabel={isArabic ?"نعم، إلغاء الطلب" :"Cancel Order"}
        cancelLabel={isArabic ?"تراجع" :"Keep Order"}
        destructive
        onConfirm={handleConfirmCancel}
      />
    </div>
  );
}
