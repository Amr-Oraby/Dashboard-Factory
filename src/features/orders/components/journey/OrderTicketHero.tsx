import { useState, type JSX } from"react";
import {
  Check,
  Copy,
  MoreHorizontal,
  Printer,
  RefreshCw,
  RotateCcw,
  XCircle,
} from"lucide-react";
import { motion, useReducedMotion } from"motion/react";
import { Badge } from"@/components/ui/badge";
import { Button } from"@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from"@/components/ui/dropdown-menu";
import { formatCurrency } from"@/lib/formatCurrency";
import { cn } from"@/lib/utils";
import type { JourneyOrderData, JourneyPaymentStatus } from"./mockJourneyData";

export interface OrderTicketHeroProps {
  order: JourneyOrderData;
  isArabic: boolean;
  onAdvanceStatus: () => void;
  onPrint: () => void;
  onRequestRefund: () => void;
  onRequestCancel: () => void;
  canAdvance: boolean;
  isUpdating?: boolean;
}

const BARCODE_WIDTHS = [
  2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 2, 3, 1, 1, 2, 1, 3, 2, 1, 2, 1,
  1, 3, 2, 1, 2, 2, 1, 3, 1, 2,
];

function BarcodeGraphic({ value }: { value: string }): JSX.Element {
  return (
    <div className="flex flex-col items-start gap-1" aria-label={value}>
      <svg
        viewBox="0 0 112 28"
        className="h-7 w-28 text-foreground"
        fill="currentColor"
        aria-hidden="true"
      >
        {BARCODE_WIDTHS.reduce<{ x: number; els: JSX.Element[] }>(
          (acc, w, idx) => {
            const isBar = idx % 2 === 0;
            if (isBar) {
              acc.els.push(
                <rect key={idx} x={acc.x} y={0} width={w * 1.4} height={28} />,
              );
            }
            acc.x += w * 1.4 + 0.9;
            return acc;
          },
          { x: 0, els: [] },
        ).els}
      </svg>
      <span
        dir="ltr"
        className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground"
      >
        {value.replace("#","")}
      </span>
    </div>
  );
}

const PAYMENT_STYLES: Record<JourneyPaymentStatus, string> = {
  paid:"border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  pending:"border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  refunded:"border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  failed:"border-rose-500/25 bg-rose-500/10 text-rose-700 dark:text-rose-300",
};

const PAYMENT_LABELS: Record<JourneyPaymentStatus, { ar: string; en: string }> = {
  paid: { ar:"مدفوع", en:"Paid" },
  pending: { ar:"بانتظار الدفع", en:"Pending" },
  refunded: { ar:"مسترد", en:"Refunded" },
  failed: { ar:"فشل الدفع", en:"Failed" },
};

export function OrderTicketHero({
  order,
  isArabic,
  onAdvanceStatus,
  onPrint,
  onRequestRefund,
  onRequestCancel,
  canAdvance,
  isUpdating = false,
}: OrderTicketHeroProps): JSX.Element {
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const locale = isArabic ?"ar" :"en";
  const moneyDir = isArabic ?"rtl" :"ltr";

  const formattedDate = new Date(order.placedAt).toLocaleDateString(
    isArabic ?"ar-SA-u-nu-latn" :"en-US",
    { year:"numeric", month:"short", day:"numeric" },
  );

  const handleCopy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(order.orderNumber);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <motion.section
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      aria-label={isArabic ? "تذكرة الطلب" : "Order Ticket"}
      className="ticket"
    >
      <div className="ticket-hero-body">
        {/* Top primary accent rail */}
        <div className="h-1.5 w-full bg-primary" />

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Main Ticket Pass */}
        <div className="relative flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 space-y-2 text-start">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                  {isArabic ?"تذكرة رحلة الطلب" :"ORDER PASS"}
                </span>
                <span className="text-foreground/20">•</span>
                <Badge
                  variant="outline"
                  className={cn("rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                    PAYMENT_STYLES[order.paymentStatus],
                  )}
                >
                  {isArabic
                    ? PAYMENT_LABELS[order.paymentStatus].ar
                    : PAYMENT_LABELS[order.paymentStatus].en}
                </Badge>
                {order.isCancelled ? (
                  <Badge
                    variant="outline"
                    className="rounded-full border-rose-500/30 bg-rose-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700 dark:text-rose-300"
                  >
                    {isArabic ?"ملغي" :"Cancelled"}
                  </Badge>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <h1
                  dir="ltr"
                  style={{ fontFamily: isArabic ? undefined : '"Space Grotesk", sans-serif' }}
                  className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                >
                  {order.orderNumber}
                </h1>
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  aria-label={isArabic ?"نسخ رقم الطلب" :"Copy order number"}
                  className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-muted/50 text-foreground/75 transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring print:hidden"
                >
                  {copied ? (
                    <Check className="size-3.5 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <Copy className="size-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Grand Total Display */}
            <div className="text-start sm:text-end">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                {isArabic ?"الإجمالي المستحق" :"TOTAL AMOUNT"}
              </p>
              <p
                dir={moneyDir}
                style={{ fontFamily: isArabic ? undefined : '"Space Grotesk", sans-serif' }}
                className="mt-1 text-3xl font-bold tracking-tight tabular-nums text-foreground sm:text-4xl"
              >
                {formatCurrency(order.total, order.currency, locale)}
              </p>
            </div>
          </div>

          {/* Ticket Meta Row + Barcode */}
          <div className="flex flex-wrap items-end justify-between gap-6 border-t border-dashed border-border pt-5">
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-start">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  {isArabic ?"تاريخ الطلب" :"DATE"}
                </p>
                <p
                  dir="ltr"
                  className="mt-0.5 text-sm font-semibold tabular-nums text-foreground"
                >
                  {formattedDate}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  {isArabic ?"المسار" :"ROUTE"}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-foreground">
                  {isArabic
                    ? `${order.shipping.originCityAr} ← ${order.shipping.cityAr}`
                    : `${order.shipping.originCityEn} → ${order.shipping.cityEn}`}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  {isArabic ?"شركة الشحن" :"CARRIER"}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-foreground">
                  {isArabic ? order.shipping.courierAr : order.shipping.courierEn}
                </p>
              </div>
            </div>

            <BarcodeGraphic value={order.orderNumber} />
          </div>
        </div>

        {/* Perforated Stub (top notch cut via CSS mask on .ticket-hero-body) */}
        <div className="relative flex flex-col justify-between gap-4 border-t border-dashed border-border bg-muted/40 p-6 lg:col-span-4 lg:border-s lg:border-t-0 sm:p-8">

          <div className="space-y-1 text-start">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {isArabic ?"قسيمة التحكم" :"CONTROL STUB"}
            </p>
            <p className="text-sm font-semibold text-foreground">
              {order.isCancelled
                ? isArabic
                  ?"الطلب ملغي"
                  :"Order cancelled"
                : order.currentStepIndex >= 4
                  ? isArabic
                    ?"تم التسليم بنجاح"
                    :"Journey completed"
                  : isArabic
                    ?"إجراءات سريعة للطلب"
                    :"Quick order actions"}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 print:hidden">
            <Button
              type="button"
              onClick={onAdvanceStatus}
              disabled={!canAdvance || isUpdating}
              className="h-10 w-full gap-2 rounded-xl bg-primary text-xs font-semibold text-white shadow-sm hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <RefreshCw
                className={cn("size-3.5", isUpdating &&"animate-spin")}
                aria-hidden="true"
              />
              <span>
                {isArabic ?"تحديث الحالة" :"Update Status"}
              </span>
            </Button>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={onPrint}
                className="h-10 flex-1 gap-2 rounded-xl border-border bg-card text-xs font-semibold text-foreground hover:bg-muted"
              >
                <Printer className="size-3.5" aria-hidden="true" />
                <span>{isArabic ?"طباعة الفاتورة" :"Print Invoice"}</span>
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label={isArabic ?"المزيد من الإجراءات" :"More actions"}
                    className="size-10 shrink-0 rounded-xl border-border bg-card text-foreground hover:bg-muted"
                  >
                    <MoreHorizontal className="size-4" aria-hidden="true" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 rounded-xl">
                  <DropdownMenuItem
                    disabled={order.isRefunded || order.paymentStatus ==="refunded"}
                    onClick={onRequestRefund}
                    className="gap-2 text-xs font-medium"
                  >
                    <RotateCcw className="size-3.5" aria-hidden="true" />
                    <span>{isArabic ?"استرداد المبلغ" :"Refund Order"}</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    disabled={order.isCancelled || order.currentStepIndex >= 4}
                    onClick={onRequestCancel}
                    className="gap-2 text-xs font-medium text-destructive focus:text-destructive"
                  >
                    <XCircle className="size-3.5" aria-hidden="true" />
                    <span>{isArabic ?"إلغاء الطلب" :"Cancel Order"}</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>
      </div>
    </motion.section>
  );
}
