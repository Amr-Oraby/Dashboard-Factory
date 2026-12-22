import { useState, type JSX } from"react";
import { Check, Copy, MapPin, Truck } from"lucide-react";
import { motion, useReducedMotion } from"motion/react";
import type { JourneyOrderData } from"./mockJourneyData";

export interface ShippingMapCardProps {
  shipping: JourneyOrderData["shipping"];
  isArabic: boolean;
}

export function ShippingMapCard({
  shipping,
  isArabic,
}: ShippingMapCardProps): JSX.Element {
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleCopyTracking = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(shipping.trackingNumber);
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
      transition={{ duration: 0.45, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
      aria-label={isArabic ?"تفاصيل الشحن" :"Shipping"}
      className="overflow-hidden rounded-3xl border border-border bg-card shadow-[0_10px_30px_-18px_rgba(24,24,22,0.16)]"
    >
      {/* Stylized abstract route map */}
      <div className="relative h-36 w-full overflow-hidden border-b border-border bg-muted/40">
        <svg
          viewBox="0 0 360 144"
          className="size-full text-foreground/12"
          fill="none"
          aria-hidden="true"
        >
          {/* Abstract street grid lines */}
          <path d="M0 32H360M0 72H360M0 112H360M60 0V144M135 0V144M220 0V144M295 0V144" stroke="currentColor" strokeWidth="1" />
          <path d="M20 144L110 0M190 144L270 0" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />

          {/* Route Arc */}
          <path
            d="M72 96 C 140 28, 220 28, 288 64"
            stroke="var(--primary)"
            strokeWidth="2.5"
            strokeDasharray="6 5"
            strokeLinecap="round"
          />

          {/* Origin dot */}
          <circle cx="72" cy="96" r="6" fill="var(--foreground)" />
          <circle cx="72" cy="96" r="12" stroke="var(--foreground)" strokeOpacity="0.2" strokeWidth="2" />

          {/* Destination pin halo */}
          <circle cx="288" cy="64" r="14" fill="var(--primary)" fillOpacity="0.18" />
          <circle cx="288" cy="64" r="7" fill="var(--primary)" />
        </svg>

        <div className="absolute inset-x-4 bottom-2.5 flex items-center justify-between text-[10px] font-semibold">
          <span className="rounded-full bg-card/90 px-2.5 py-0.5 text-foreground shadow-xs">
            {isArabic ? shipping.originCityAr : shipping.originCityEn}
          </span>
          <span className="rounded-full bg-primary px-2.5 py-0.5 text-white shadow-xs">
            {isArabic ? shipping.cityAr : shipping.cityEn}
          </span>
        </div>
      </div>

      <div className="space-y-4 p-5 text-start">
        <div className="flex items-start gap-2.5">
          <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <div className="min-w-0">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              {isArabic ?"عنوان التوصيل" :"SHIPPING ADDRESS"}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-foreground">
              {isArabic ? shipping.addressAr : shipping.addressEn}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 border-t border-dashed border-border pt-4">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <Truck className="size-3.5" aria-hidden="true" />
              {isArabic ?"الناقل" :"Courier"}
            </span>
            <span className="font-semibold text-foreground">
              {isArabic ? shipping.courierAr : shipping.courierEn}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-xl bg-muted/40 px-3 py-2">
            <div className="min-w-0">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                {isArabic ?"رقم التتبع" :"TRACKING NUMBER"}
              </p>
              <p dir="ltr" className="truncate font-mono text-xs font-semibold text-foreground">
                {shipping.trackingNumber}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void handleCopyTracking()}
              aria-label={isArabic ?"نسخ رقم التتبع" :"Copy tracking number"}
              className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-foreground/75 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring print:hidden"
            >
              {copied ? (
                <Check className="size-3.5 text-emerald-600" aria-hidden="true" />
              ) : (
                <Copy className="size-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
