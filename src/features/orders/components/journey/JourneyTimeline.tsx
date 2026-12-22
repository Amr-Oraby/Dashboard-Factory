import type { JSX } from"react";
import { Check, Package, XCircle } from"lucide-react";
import { motion, useReducedMotion } from"motion/react";
import { cn } from"@/lib/utils";
import type { JourneyStep } from"./mockJourneyData";

export interface JourneyTimelineProps {
  steps: readonly JourneyStep[];
  currentStepIndex: number;
  isCancelled: boolean;
  isArabic: boolean;
}

function formatStepTime(iso: string | null, isArabic: boolean): string {
  if (!iso) return isArabic ?"قيد الانتظار" :"Pending";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString(isArabic ?"ar-SA-u-nu-latn" :"en-US", {
    month:"short",
    day:"numeric",
    hour:"2-digit",
    minute:"2-digit",
  });
}

export function JourneyTimeline({
  steps,
  currentStepIndex,
  isCancelled,
  isArabic,
}: JourneyTimelineProps): JSX.Element {
  const shouldReduceMotion = useReducedMotion();
  const maxIndex = Math.max(1, steps.length - 1);
  const progressFraction = Math.min(1, Math.max(0, currentStepIndex / maxIndex));
  const progressPercent = `${progressFraction * 100}%`;

  return (
    <motion.section
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      aria-label={isArabic ?"مسار الشحنة" :"Journey Timeline"}
      className="rounded-3xl border border-border bg-card p-6 shadow-[0_10px_30px_-18px_rgba(24,24,22,0.16)] sm:p-7"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-start">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
            {isArabic ?"مسار التتبع المباشر" :"LIVE ROUTE"}
          </p>
          <h2
            style={{ fontFamily: isArabic ? undefined : '"Space Grotesk", sans-serif' }}
            className="mt-0.5 text-lg font-bold tracking-tight text-foreground"
          >
            {isArabic ?"رحلة الطلب" :"The Order Journey"}
          </h2>
        </div>

        <span className="rounded-full bg-muted/50 px-3 py-1 font-mono text-xs font-semibold tabular-nums text-foreground">
          {isCancelled
            ? isArabic
              ?"متوقف"
              :"HALTED"
            : `${Math.round(progressFraction * 100)}%`}
        </span>
      </div>

      {isCancelled ? (
        <div className="flex items-center gap-3 rounded-2xl border border-rose-500/25 bg-rose-500/10 p-4 text-rose-700 dark:text-rose-300">
          <XCircle className="size-5 shrink-0" aria-hidden="true" />
          <p className="text-sm font-medium">
            {isArabic
              ?"تم إلغاء هذا الطلب وتوقف مسار الشحن."
              :"This order was cancelled and its journey has been halted."}
          </p>
        </div>
      ) : (
        <div className="relative">
          {/* Desktop horizontal route line */}
          <div className="relative hidden md:block">
            <div className="relative mx-8 mb-5 flex items-center">
              {/* Dashed remaining track */}
              <div
                aria-hidden="true"
                className="h-0 w-full border-t-2 border-dashed border-border"
              />

              {/* Self-drawing active track */}
              <motion.div
                aria-hidden="true"
                initial={shouldReduceMotion ? { scaleX: progressFraction } : { scaleX: 0 }}
                animate={{ scaleX: progressFraction }}
                transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: isArabic ?"right center" :"left center" }}
                className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-primary"
              />

              {/* Sliding Parcel Icon resting on current step */}
              <motion.div
                initial={
                  shouldReduceMotion
                    ? false
                    : isArabic
                      ? { right:"0%" }
                      : { left:"0%" }
                }
                animate={
                  isArabic
                    ? { right: progressPercent }
                    : { left: progressPercent }
                }
                transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className={cn("absolute top-1/2 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-2xl border-2 border-card bg-primary text-white shadow-md ring-4 ring-primary/15",
                  isArabic ?"translate-x-1/2" :"-translate-x-1/2",
                )}
              >
                <Package className="size-4.5" aria-hidden="true" />
              </motion.div>

              {/* Step dot markers along line */}
              <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-between">
                {steps.map((step, idx) => {
                  const completed = idx < currentStepIndex;
                  const active = idx === currentStepIndex;
                  return (
                    <span
                      key={step.key}
                      className={cn("flex size-5 items-center justify-center rounded-full border-2 transition-colors",
                        completed
                          ?"border-primary bg-primary text-white"
                          : active
                            ?"opacity-0"
                            :"border-border bg-card",
                      )}
                    >
                      {completed ? <Check className="size-3" strokeWidth={3} /> : null}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Labels row */}
            <div className="grid grid-cols-5 gap-2">
              {steps.map((step, idx) => {
                const completed = idx <= currentStepIndex;
                const active = idx === currentStepIndex;
                return (
                  <div key={step.key} className="space-y-1 text-center">
                    <p
                      className={cn("text-sm transition-colors",
                        active
                          ?"font-bold text-primary"
                          : completed
                            ?"font-semibold text-foreground"
                            :"font-medium text-muted-foreground",
                      )}
                    >
                      {isArabic ? step.labelAr : step.labelEn}
                    </p>
                    <p
                      dir="ltr"
                      className="font-mono text-[11px] tabular-nums text-muted-foreground"
                    >
                      {formatStepTime(step.timestamp, isArabic)}
                    </p>
                    <p className="truncate text-[11px] text-muted-foreground/80">
                      {isArabic ? step.locationAr : step.locationEn}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile vertical timeline */}
          <ol className="space-y-0 md:hidden">
            {steps.map((step, idx) => {
              const completed = idx < currentStepIndex;
              const active = idx === currentStepIndex;
              const isLast = idx === steps.length - 1;
              return (
                <li key={step.key} className="relative flex gap-4 pb-6 last:pb-0">
                  {!isLast ? (
                    <span
                      aria-hidden="true"
                      className={cn("absolute start-[15px] top-8 bottom-0 w-0 border-s-2",
                        completed
                          ?"border-solid border-primary"
                          :"border-dashed border-border",
                      )}
                    />
                  ) : null}

                  <span
                    className={cn("relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border-2",
                      active
                        ?"border-primary bg-primary text-white ring-4 ring-primary/15"
                        : completed
                          ?"border-primary bg-primary/10 text-primary"
                          :"border-border bg-card text-muted-foreground",
                    )}
                  >
                    {active ? (
                      <Package className="size-4" aria-hidden="true" />
                    ) : completed ? (
                      <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                    ) : (
                      <span className="size-2 rounded-full bg-current opacity-40" />
                    )}
                  </span>

                  <div className="min-w-0 flex-1 text-start">
                    <p
                      className={cn("text-sm",
                        active
                          ?"font-bold text-primary"
                          : completed
                            ?"font-semibold text-foreground"
                            :"font-medium text-muted-foreground",
                      )}
                    >
                      {isArabic ? step.labelAr : step.labelEn}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {isArabic ? step.locationAr : step.locationEn}
                    </p>
                    <p
                      dir="ltr"
                      className="mt-0.5 font-mono text-[11px] tabular-nums text-muted-foreground/85 text-start"
                    >
                      {formatStepTime(step.timestamp, isArabic)}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </motion.section>
  );
}
