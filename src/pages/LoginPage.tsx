import type { JSX } from "react";
import { ArrowLeft, Languages, LayoutDashboard } from "lucide-react";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { LoginForm } from "@/features/auth/components/LoginForm";

export function LoginPage(): JSX.Element {
  const { t, i18n } = useTranslation("auth");
  const { t: tCommon } = useTranslation("common");
  const isArabic = (i18n.resolvedLanguage ?? i18n.language ?? "ar").startsWith(
    "ar"
  );

  const websiteUrl =
    (import.meta.env.VITE_WEBSITE_URL as string | undefined)?.trim() || "#";
  const isExternalWebsite =
    websiteUrl.startsWith("http://") || websiteUrl.startsWith("https://");

  function handleToggleLanguage(): void {
    void i18n.changeLanguage(isArabic ? "en" : "ar");
  }

  return (
    <div
      className="dark relative flex min-h-screen w-full items-center justify-center overflow-hidden p-4 text-foreground sm:p-6 lg:p-10"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 20% 10%, color-mix(in oklab, var(--primary) 28%, transparent), transparent 60%), radial-gradient(ellipse 70% 55% at 85% 90%, color-mix(in oklab, var(--brand-accent) 24%, transparent), transparent 62%), linear-gradient(145deg, var(--brand-darker) 0%, var(--brand-dark) 54%, var(--brand-darker) 100%)",
      }}
    >
      {/* Subtle Apple Keynote Ambient Mesh Glows */}
      <div
        className="pointer-events-none absolute -top-40 start-1/4 size-[520px] rounded-full opacity-25 blur-3xl"
        style={{ backgroundColor: "var(--primary)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-44 end-1/4 size-[460px] rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: "var(--brand-accent)" }}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-white/12 p-2.5 shadow-2xl shadow-black/50 backdrop-blur-2xl sm:p-3 lg:grid-cols-12"
        style={{
          backgroundColor:
            "color-mix(in oklab, var(--brand-dark) 82%, transparent)",
        }}
      >
        {/* Static Hero Showcase Panel */}
        <div
          className="relative hidden min-h-[560px] flex-col justify-between overflow-hidden rounded-2xl border border-white/8 p-8 text-white lg:col-span-6 lg:flex"
          style={{ backgroundColor: "var(--brand-darker)" }}
        >
          <img
            src="/login-bg.svg"
            alt={tCommon("app.title", { defaultValue: "Dashboard" })}
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Subtle preset-adaptive gradient overlay */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, color-mix(in oklab, var(--brand-darker) 88%, transparent) 0%, color-mix(in oklab, var(--primary) 18%, transparent) 50%, color-mix(in oklab, var(--brand-darker) 30%, transparent) 100%)",
            }}
            aria-hidden="true"
          />

          {/* Top Bar inside Showcase */}
          <div className="relative z-10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-md">
                <LayoutDashboard className="size-4" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold tracking-tight text-white drop-shadow-sm">
                {tCommon("app.title", { defaultValue: "Dashboard" })}
              </span>
            </div>

            <a
              href={websiteUrl}
              {...(isExternalWebsite
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white ring-1 ring-white/20 backdrop-blur-md transition-colors hover:bg-white/18"
            >
              <span>
                {t("backToWebsite", { defaultValue: "Back to website" })}
              </span>
              <ArrowLeft
                className="size-3.5 ltr:rotate-180"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Bottom Headline */}
          <div className="relative z-10 space-y-2 text-start">
            <h2 className="max-w-sm text-3xl font-semibold leading-tight tracking-tight text-white">
              {t("heroHeadline", {
                defaultValue: "Manage Operations With Precision",
              })}
            </h2>
          </div>
        </div>

        {/* Form Panel (Dark Frosted Studio Surface) */}
        <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-6 lg:p-10">
          {/* Top Controls */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 lg:hidden">
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                <LayoutDashboard className="size-4" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold tracking-tight text-foreground">
                {tCommon("app.title", { defaultValue: "Dashboard" })}
              </span>
            </div>

            <div className="ms-auto flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleToggleLanguage}
                className="rounded-full border-white/15 bg-white/6 px-3.5 text-white backdrop-blur-md hover:bg-white/12 hover:text-white"
              >
                <Languages className="me-1.5 size-4" aria-hidden="true" />
                {isArabic
                  ? t("switchToEnglish", { defaultValue: "English" })
                  : t("switchToArabic", { defaultValue: "العربية" })}
              </Button>
            </div>
          </div>

          {/* Centered Form */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.36,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mx-auto my-auto w-full max-w-xs space-y-5 py-6"
          >
            <div className="space-y-1.5 text-start">
              <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {t("loginTitle", { defaultValue: "Sign in" })}
              </h1>
              <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {t("loginSubtitle", {
                  defaultValue:
                    "Enter your credentials to access the dashboard",
                })}
              </p>
            </div>

            <LoginForm />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
