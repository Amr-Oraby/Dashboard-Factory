import type { JSX } from "react";
import { Bell, Loader2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { SPRING_SNAPPY } from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/button";
import { usePushNotifications } from "../hooks";

export function PushNotificationListener(): JSX.Element {
  const { t } = useTranslation("notifications");
  const { shouldShowPrompt, requesting, enablePush, dismissPrompt } =
    usePushNotifications();

  return (
    <AnimatePresence>
      {shouldShowPrompt ? (
        <motion.aside
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.96 }}
          transition={SPRING_SNAPPY}
          role="dialog"
          aria-label={t("push.promptTitle", {
            defaultValue: "Enable Push Notifications",
          })}
          className="glass-surface apple-elevated fixed bottom-4 end-4 z-50 w-[calc(100vw-2rem)] max-w-sm rounded-2xl border border-border/80 p-4 text-card-foreground"
        >
          <div className="flex items-start gap-3">
            <span
              className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary"
              aria-hidden="true"
            >
              <Bell className="size-5" />
            </span>

            <div className="min-w-0 flex-1 text-start">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-foreground">
                  {t("push.promptTitle", {
                    defaultValue: "Enable Push Notifications",
                  })}
                </h3>
                <button
                  type="button"
                  onClick={dismissPrompt}
                  aria-label={t("push.later", { defaultValue: "Later" })}
                  className="-me-1 -mt-1 inline-flex size-7 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {t("push.promptDescription", {
                  defaultValue:
                    "Get instant alerts for new orders, customer activity, and important updates.",
                })}
              </p>

              <div className="mt-3 flex items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  onClick={() => void enablePush()}
                  disabled={requesting}
                  className="h-8 rounded-xl px-3.5 text-xs"
                >
                  {requesting ? (
                    <Loader2
                      className="me-1.5 size-3.5 animate-spin"
                      aria-hidden="true"
                    />
                  ) : null}
                  {t("push.enable", { defaultValue: "Enable" })}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={dismissPrompt}
                  disabled={requesting}
                  className="h-8 rounded-xl px-3 text-xs text-muted-foreground"
                >
                  {t("push.later", { defaultValue: "Later" })}
                </Button>
              </div>
            </div>
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
