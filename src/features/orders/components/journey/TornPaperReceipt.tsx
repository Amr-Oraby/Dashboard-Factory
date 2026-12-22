import type { JSX } from"react";
import { motion, useReducedMotion } from"motion/react";
import { formatCurrency } from"@/lib/formatCurrency";

export interface TornPaperReceiptProps {
  subtotal: number;
  discount: number;
  shippingFee: number;
  tax: number;
  total: number;
  currency: string;
  isArabic: boolean;
}

export function TornPaperReceipt({
  subtotal,
  discount,
  shippingFee,
  tax,
  total,
  currency,
  isArabic,
}: TornPaperReceiptProps): JSX.Element {
  const shouldReduceMotion = useReducedMotion();
  const locale = isArabic ?"ar" :"en";
  const moneyDir = isArabic ?"rtl" :"ltr";

  return (
    <motion.section
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      aria-label={isArabic ?"ملخص الفاتورة" :"Receipt Summary"}
      className="relative"
    >
      <div className="rounded-t-3xl border border-b-0 border-border bg-card px-6 pb-5 pt-6 shadow-[0_10px_30px_-18px_rgba(24,24,22,0.16)]">
        <div className="mb-4 flex items-center justify-between border-b border-dashed border-border pb-3">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            {isArabic ?"إيصال الدفع" :"PAYMENT RECEIPT"}
          </p>
          <span className="font-mono text-[10px] text-muted-foreground">
            {currency}
          </span>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">
              {isArabic ?"المجموع الفرعي" :"Subtotal"}
            </span>
            <span
              dir={moneyDir}
              className="font-mono font-medium tabular-nums text-foreground"
            >
              {formatCurrency(subtotal, currency, locale)}
            </span>
          </div>

          {discount > 0 ? (
            <div className="flex items-center justify-between gap-4">
              <span className="text-muted-foreground">
                {isArabic ?"الخصم" :"Discount"}
              </span>
              <span
                dir={moneyDir}
                className="font-mono font-semibold tabular-nums text-emerald-600 dark:text-emerald-400"
              >
                -{formatCurrency(discount, currency, locale)}
              </span>
            </div>
          ) : null}

          <div className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">
              {isArabic ?"رسوم الشحن" :"Shipping"}
            </span>
            <span
              dir={moneyDir}
              className="font-mono font-medium tabular-nums text-foreground"
            >
              {formatCurrency(shippingFee, currency, locale)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">
              {isArabic ?"الضريبة (١٥٪)" :"Tax (15%)"}
            </span>
            <span
              dir={moneyDir}
              className="font-mono font-medium tabular-nums text-foreground"
            >
              {formatCurrency(tax, currency, locale)}
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between gap-4 border-t-2 border-dashed border-border pt-4">
            <span className="text-base font-bold text-foreground">
              {isArabic ?"الإجمالي النهائي" :"Total"}
            </span>
            <span
              dir={moneyDir}
              style={{ fontFamily: isArabic ? undefined : '"Space Grotesk", sans-serif' }}
              className="text-2xl font-bold tracking-tight tabular-nums text-primary"
            >
              {formatCurrency(total, currency, locale)}
            </span>
          </div>
        </div>
      </div>

      {/* Serrated torn paper edge */}
      <svg
        viewBox="0 0 600 18"
        preserveAspectRatio="none"
        className="block h-4 w-full text-card drop-shadow-[0_4px_4px_rgba(24,24,22,0.06)]"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,0 L600,0 L600,6 L585,18 L570,6 L555,18 L540,6 L525,18 L510,6 L495,18 L480,6 L465,18 L450,6 L435,18 L420,6 L405,18 L390,6 L375,18 L360,6 L345,18 L330,6 L315,18 L300,6 L285,18 L270,6 L255,18 L240,6 L225,18 L210,6 L195,18 L180,6 L165,18 L150,6 L135,18 L120,6 L105,18 L90,6 L75,18 L60,6 L45,18 L30,6 L15,18 L0,6 Z"
        />
      </svg>
    </motion.section>
  );
}
