import { useState, type JSX } from"react";
import { Check, Copy, CreditCard, MapPin } from"lucide-react";
import { motion, useReducedMotion } from"motion/react";
import type { JourneyOrderData } from"./mockJourneyData";

export interface BillingPaymentCardProps {
  billing: JourneyOrderData["billing"];
  isArabic: boolean;
}

export function BillingPaymentCard({
  billing,
  isArabic,
}: BillingPaymentCardProps): JSX.Element {
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleCopyTxn = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(billing.transactionId);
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
      transition={{ duration: 0.45, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
      aria-label={isArabic ?"الدفع والفوترة" :"Billing & Payment"}
      className="rounded-3xl border border-border bg-card p-5 shadow-[0_10px_30px_-18px_rgba(24,24,22,0.16)]"
    >
      <div className="mb-4 text-start">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
          {isArabic ?"الدفع والفوترة" :"BILLING"}
        </p>
        <h3
          style={{ fontFamily: isArabic ? undefined : '"Space Grotesk", sans-serif' }}
          className="mt-0.5 text-base font-bold text-foreground"
        >
          {isArabic ?"تفاصيل العملية" :"Payment Details"}
        </h3>
      </div>

      {/* Masked Card Preview */}
      <div className="mb-4 flex items-center justify-between rounded-2xl bg-primary px-4 py-3.5 text-white">
        <div className="space-y-1 text-start">
          <div className="flex items-center gap-2 text-xs text-white/70">
            <CreditCard className="size-3.5" aria-hidden="true" />
            <span>{isArabic ? billing.methodAr : billing.methodEn}</span>
          </div>
          <p dir="ltr" className="font-mono text-sm font-semibold tracking-widest tabular-nums">
            •••• •••• •••• {billing.last4}
          </p>
        </div>
        <span className="rounded-md bg-card/15 px-2 py-1 font-mono text-[10px] font-bold tracking-wider">
          {billing.cardBrand}
        </span>
      </div>

      <div className="space-y-3 text-start text-xs">
        <div className="flex items-center justify-between gap-2 rounded-xl bg-muted/40 px-3 py-2">
          <div className="min-w-0">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
              {isArabic ?"معرف العملية" :"TRANSACTION ID"}
            </p>
            <p dir="ltr" className="truncate font-mono text-xs font-semibold text-foreground">
              {billing.transactionId}
            </p>
          </div>
          <button
            type="button"
            onClick={() => void handleCopyTxn()}
            aria-label={isArabic ?"نسخ معرف العملية" :"Copy transaction ID"}
            className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-foreground/75 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring print:hidden"
          >
            {copied ? (
              <Check className="size-3.5 text-emerald-600" aria-hidden="true" />
            ) : (
              <Copy className="size-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="flex items-start gap-2 pt-1 text-muted-foreground">
          <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          <p className="leading-relaxed">
            {isArabic ? billing.addressAr : billing.addressEn}
          </p>
        </div>
      </div>
    </motion.section>
  );
}
