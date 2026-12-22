import { useState, type FormEvent, type JSX } from"react";
import { CreditCard, MessageSquarePlus, Send, ShieldCheck, Truck } from"lucide-react";
import { motion, useReducedMotion } from"motion/react";
import { Button } from"@/components/ui/button";
import { Textarea } from"@/components/ui/textarea";
import { cn } from"@/lib/utils";
import type { JourneyActivityEntry } from"./mockJourneyData";

export interface OrderActivityLogProps {
  entries: readonly JourneyActivityEntry[];
  isArabic: boolean;
  onAddNote: (message: string) => void;
}

const KIND_STYLES: Record<
  JourneyActivityEntry["kind"],
  { icon: typeof ShieldCheck; badgeClass: string; labelAr: string; labelEn: string }
> = {
  system: {
    icon: ShieldCheck,
    badgeClass:"bg-muted text-muted-foreground",
    labelAr:"النظام",
    labelEn:"System",
  },
  note: {
    icon: MessageSquarePlus,
    badgeClass:"bg-primary/10 text-primary",
    labelAr:"ملاحظة داخلية",
    labelEn:"Internal Note",
  },
  payment: {
    icon: CreditCard,
    badgeClass:"bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
    labelAr:"الدفع",
    labelEn:"Payment",
  },
  shipping: {
    icon: Truck,
    badgeClass:"bg-sky-500/12 text-sky-700 dark:text-sky-300",
    labelAr:"الشحن",
    labelEn:"Shipping",
  },
};

function formatEntryTime(iso: string, isArabic: boolean): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString(isArabic ?"ar-SA-u-nu-latn" :"en-US", {
    month:"short",
    day:"numeric",
    hour:"2-digit",
    minute:"2-digit",
  });
}

export function OrderActivityLog({
  entries,
  isArabic,
  onAddNote,
}: OrderActivityLogProps): JSX.Element {
  const [draft, setDraft] = useState("");
  const shouldReduceMotion = useReducedMotion();

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    onAddNote(trimmed);
    setDraft("");
  };

  return (
    <motion.section
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
      aria-label={isArabic ?"سجل النشاط والملاحظات" :"Activity Log"}
      className="rounded-3xl border border-border bg-card p-6 shadow-[0_10px_30px_-18px_rgba(24,24,22,0.16)]"
    >
      <div className="mb-5 text-start">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
          {isArabic ?"سجل العمليات" :"LOGBOOK"}
        </p>
        <h2
          style={{ fontFamily: isArabic ? undefined : '"Space Grotesk", sans-serif' }}
          className="mt-0.5 text-lg font-bold tracking-tight text-foreground"
        >
          {isArabic ?"النشاط والملاحظات الداخلية" :"Activity & Internal Notes"}
        </h2>
      </div>

      {/* Add internal note form */}
      <form onSubmit={handleSubmit} className="mb-6 space-y-2.5 print:hidden">
        <Textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={2}
          placeholder={
            isArabic
              ?"أضف ملاحظة داخلية لفريق العمل..."
              :"Add an internal note for the team..."
          }
          aria-label={isArabic ?"ملاحظة داخلية" :"Internal note"}
          className="resize-none rounded-2xl border-border bg-muted/40 text-sm text-foreground placeholder:text-muted-foreground/75 focus-visible:ring-ring"
        />
        <div className="flex justify-end">
          <Button
            type="submit"
            size="sm"
            disabled={!draft.trim()}
            className="h-9 gap-1.5 rounded-xl bg-primary px-4 text-xs font-semibold text-white hover:bg-primary/90"
          >
            <Send className="size-3.5 rtl:rotate-180" aria-hidden="true" />
            <span>{isArabic ?"إضافة ملاحظة" :"Add Note"}</span>
          </Button>
        </div>
      </form>

      {/* Activity Feed */}
      <ol className="space-y-4">
        {entries.map((entry, idx) => {
          const meta = KIND_STYLES[entry.kind];
          const Icon = meta.icon;
          const isLast = idx === entries.length - 1;
          return (
            <li key={entry.id} className="relative flex gap-3.5">
              {!isLast ? (
                <span
                  aria-hidden="true"
                  className="absolute start-[15px] top-9 bottom-[-12px] w-px bg-primary/10 /10"
                />
              ) : null}

              <span
                className={cn("relative z-10 mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl",
                  meta.badgeClass,
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
              </span>

              <div className="min-w-0 flex-1 space-y-1 rounded-2xl border border-border bg-muted/30 px-4 py-3 text-start /60">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-foreground">
                      {isArabic ? entry.authorAr : entry.authorEn}
                    </span>
                    <span
                      className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold",
                        meta.badgeClass,
                      )}
                    >
                      {isArabic ? meta.labelAr : meta.labelEn}
                    </span>
                  </div>
                  <span
                    dir="ltr"
                    className="font-mono text-[10px] tabular-nums text-muted-foreground"
                  >
                    {formatEntryTime(entry.timestamp, isArabic)}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-foreground/85">
                  {isArabic ? entry.messageAr : entry.messageEn}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </motion.section>
  );
}
