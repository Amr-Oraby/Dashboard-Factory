import type { JSX } from"react";
import { Award, Mail, MessageCircle, Phone } from"lucide-react";
import { motion, useReducedMotion } from"motion/react";
import { Avatar, AvatarFallback } from"@/components/ui/avatar";
import { formatCurrency, formatMoneyNumber } from"@/lib/formatCurrency";
import type { JourneyOrderData } from"./mockJourneyData";

export interface CustomerPassportCardProps {
  customer: JourneyOrderData["customer"];
  currency: string;
  isArabic: boolean;
}

export function CustomerPassportCard({
  customer,
  currency,
  isArabic,
}: CustomerPassportCardProps): JSX.Element {
  const shouldReduceMotion = useReducedMotion();
  const locale = isArabic ?"ar" :"en";
  const moneyDir = isArabic ?"rtl" :"ltr";

  const sinceYear = new Date(customer.since).getFullYear();

  return (
    <motion.section
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
      aria-label={isArabic ?"بطاقة العميل" :"Customer ID Passport"}
      className="overflow-hidden rounded-3xl border border-border bg-card shadow-[0_10px_30px_-18px_rgba(24,24,22,0.16)]"
    >
      {/* Passport Top Strip */}
      <div className="flex items-center justify-between border-b border-dashed border-border bg-muted/40 px-5 py-3">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          {isArabic ?"جواز العميل" :"ID PASSPORT"}
        </span>
        <span
          dir="ltr"
          className="font-mono text-[10px] font-semibold tracking-wider text-foreground/70"
        >
          {customer.passportCode}
        </span>
      </div>

      <div className="space-y-5 p-5">
        {/* Identity */}
        <div className="flex items-center gap-3.5">
          <Avatar className="size-14 shrink-0 rounded-2xl border-2 border-primary/25 shadow-xs">
            <AvatarFallback
              style={{ fontFamily: isArabic ? undefined : '"Space Grotesk", sans-serif' }}
              className="rounded-2xl bg-primary text-base font-bold text-white"
            >
              {customer.initials}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 space-y-1 text-start">
            <h3
              style={{ fontFamily: isArabic ? undefined : '"Space Grotesk", sans-serif' }}
              className="truncate text-base font-bold text-foreground"
            >
              {isArabic ? customer.nameAr : customer.nameEn}
            </h3>
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
              <Award className="size-3" aria-hidden="true" />
              {isArabic ? customer.loyaltyTierAr : customer.loyaltyTierEn}
            </span>
          </div>
        </div>

        {/* Lifetime Stats */}
        <div className="grid grid-cols-3 gap-2 rounded-2xl border border-border bg-muted/40 p-3 text-center">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              {isArabic ?"الطلبات" :"ORDERS"}
            </p>
            <p
              style={{ fontFamily: isArabic ? undefined : '"Space Grotesk", sans-serif' }}
              className="mt-0.5 text-base font-bold tabular-nums text-foreground"
            >
              {formatMoneyNumber(customer.totalOrders, locale, {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              })}
            </p>
          </div>
          <div className="border-x border-border px-1">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              {isArabic ?"الإنفاق" :"SPEND"}
            </p>
            <p
              dir={moneyDir}
              className="mt-0.5 truncate text-xs font-bold tabular-nums text-primary"
            >
              {formatCurrency(customer.lifetimeSpend, currency, locale, {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              })}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              {isArabic ?"منذ" :"SINCE"}
            </p>
            <p
              dir="ltr"
              className="mt-0.5 font-mono text-sm font-bold tabular-nums text-foreground"
            >
              {sinceYear}
            </p>
          </div>
        </div>

        {/* Contact Lines */}
        <div className="space-y-2 text-start text-xs">
          <div className="flex items-center justify-between gap-2 rounded-xl bg-muted/40 px-3 py-2">
            <span className="text-muted-foreground">
              {isArabic ?"البريد" :"Email"}
            </span>
            <span dir="ltr" className="truncate font-mono text-foreground">
              {customer.email}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-xl bg-muted/40 px-3 py-2">
            <span className="text-muted-foreground">
              {isArabic ?"الهاتف" :"Phone"}
            </span>
            <span dir="ltr" className="font-mono tabular-nums text-foreground">
              {customer.phone}
            </span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-2 print:hidden">
          <a
            href={`tel:${customer.phone.replace(/\s+/g,"")}`}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-border bg-card text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <Phone className="size-3.5" aria-hidden="true" />
            <span>{isArabic ?"اتصال" :"Call"}</span>
          </a>
          <a
            href={`mailto:${customer.email}`}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-border bg-card text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <Mail className="size-3.5" aria-hidden="true" />
            <span>{isArabic ?"بريد" :"Email"}</span>
          </a>
          <a
            href={`https://wa.me/${customer.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:text-emerald-300"
          >
            <MessageCircle className="size-3.5" aria-hidden="true" />
            <span>{isArabic ?"واتساب" :"WhatsApp"}</span>
          </a>
        </div>
      </div>
    </motion.section>
  );
}
