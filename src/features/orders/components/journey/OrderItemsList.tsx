import type { JSX } from"react";
import { Package } from"lucide-react";
import { motion, useReducedMotion } from"motion/react";
import { formatCurrency, formatMoneyNumber } from"@/lib/formatCurrency";
import type { JourneyOrderItem } from"./mockJourneyData";

export interface OrderItemsListProps {
  items: readonly JourneyOrderItem[];
  currency: string;
  isArabic: boolean;
}

export function OrderItemsList({
  items,
  currency,
  isArabic,
}: OrderItemsListProps): JSX.Element {
  const shouldReduceMotion = useReducedMotion();
  const locale = isArabic ?"ar" :"en";
  const moneyDir = isArabic ?"rtl" :"ltr";

  return (
    <motion.section
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
      aria-label={isArabic ?"محتويات الطلب" :"Order Items"}
      className="overflow-hidden rounded-3xl border border-border bg-card shadow-[0_10px_30px_-18px_rgba(24,24,22,0.16)]"
    >
      <div className="flex items-center justify-between gap-2 border-b border-border px-6 py-5">
        <div className="text-start">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
            {isArabic ?"بيان الشحنة" :"MANIFEST"}
          </p>
          <h2
            style={{ fontFamily: isArabic ? undefined : '"Space Grotesk", sans-serif' }}
            className="mt-0.5 text-lg font-bold tracking-tight text-foreground"
          >
            {isArabic ?"المنتجات" :"Order Items"}
          </h2>
        </div>

        <span className="rounded-full bg-muted/50 px-3 py-1 font-mono text-xs font-semibold tabular-nums text-foreground">
          {formatMoneyNumber(items.length, locale, {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
          })}{""}
          {isArabic ?"أصناف" :"SKUs"}
        </span>
      </div>

      {items.length === 0 ? (
        <div className="px-6 py-12 text-center text-sm text-muted-foreground">
          {isArabic ?"لا توجد منتجات في هذا الطلب." :"No items in this order."}
        </div>
      ) : (
        <ul className="divide-y divide-border/60 px-6">
          {items.map((item) => (
            <li
              key={item.id}
              className="group flex flex-col gap-4 py-5 transition-colors hover:bg-muted/30 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div
                  className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border text-foreground/70 transition-transform duration-300 group-hover:scale-[1.03]"
                  style={{ backgroundColor: item.accentBg }}
                >
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={isArabic ? item.nameAr : item.nameEn}
                      className="size-full object-cover"
                    />
                  ) : (
                    <Package className="size-7 text-foreground/65" aria-hidden="true" />
                  )}
                </div>

                <div className="min-w-0 space-y-1 text-start">
                  <p className="truncate text-sm font-semibold text-foreground sm:text-base">
                    {isArabic ? item.nameAr : item.nameEn}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {isArabic ? item.variantAr : item.variantEn}
                  </p>
                  <span
                    dir="ltr"
                    className="inline-block rounded-md bg-muted/50 px-2 py-0.5 font-mono text-[10px] font-medium text-muted-foreground"
                  >
                    {item.sku}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-6 sm:justify-end">
                <div className="text-start sm:text-end">
                  <p
                    dir={moneyDir}
                    className="whitespace-nowrap text-xs text-muted-foreground tabular-nums"
                  >
                    {formatCurrency(item.unitPrice, currency, locale)} ×{""}
                    {formatMoneyNumber(item.quantity, locale, {
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 0,
                    })}
                  </p>
                </div>
                <p
                  dir={moneyDir}
                  style={{ fontFamily: isArabic ? undefined : '"Space Grotesk", sans-serif' }}
                  className="min-w-[100px] whitespace-nowrap text-end text-base font-bold tabular-nums text-foreground"
                >
                  {formatCurrency(item.unitPrice * item.quantity, currency, locale)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </motion.section>
  );
}
