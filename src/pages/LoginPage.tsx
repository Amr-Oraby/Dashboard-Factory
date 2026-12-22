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
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-muted p-4 sm:p-6 lg:p-10">
      {/* Diagonal Split Backdrop: Dark Artwork End Half */}
      <div
        className="pointer-events-none absolute inset-y-0 end-0 hidden w-[64%] overflow-hidden lg:block"
        style={{
          backgroundColor: "var(--brand-darker)",
          clipPath: isArabic
            ? "polygon(0 0, 100% 0, 90% 100%, 0 100%)"
            : "polygon(10% 0, 100% 0, 100% 100%, 0% 100%)",
        }}
        aria-hidden="true"
      >
        <img
          src="/login-bg.svg"
          alt=""
          className="h-full w-full scale-105 object-cover opacity-80"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(145deg, color-mix(in oklab, var(--brand-darker) 55%, transparent) 0%, color-mix(in oklab, var(--brand-dark) 45%, transparent) 55%, color-mix(in oklab, var(--primary) 22%, transparent) 100%)",
          }}
        />
      </div>

      {/* Centered Framed Split Card */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex min-h-[600px] w-full max-w-5xl flex-col overflow-hidden rounded-[28px] bg-card p-2.5 shadow-2xl shadow-black/20 sm:rounded-[32px] sm:p-3 lg:flex-row"
      >
        {/* Start Panel: Crisp Light/Themed Form Surface (Right in AR, Left in EN) */}
        <div className="flex flex-1 flex-col justify-between px-5 py-6 sm:px-9 sm:py-7 lg:px-10">
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm lg:hidden">
                <LayoutDashboard className="size-4" aria-hidden="true" />
              </span>
              <span className="text-sm font-extrabold tracking-wide text-foreground uppercase">
                {tCommon("app.title", { defaultValue: "Dashboard" })}
              </span>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleToggleLanguage}
              className="rounded-full border-border bg-background px-3.5 text-xs font-medium text-foreground shadow-none hover:bg-muted"
            >
              <Languages className="me-1.5 size-3.5" aria-hidden="true" />
              {isArabic
                ? t("switchToEnglish", { defaultValue: "EN" })
                : t("switchToArabic", { defaultValue: "العربية" })}
            </Button>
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
            className="mx-auto my-auto w-full max-w-[330px] space-y-6 py-8"
          >
            <div className="space-y-1.5 text-center">
              <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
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

        {/* End Panel: Inset Rounded Artwork Showcase (Left in AR, Right in EN) */}
        <div
          className="relative hidden w-[51%] shrink-0 flex-col justify-between overflow-hidden rounded-[22px] p-7 text-white lg:flex"
          style={{
            backgroundColor: "var(--brand-darker)",
            clipPath: isArabic
              ? "polygon(0 0, 100% 0, 93% 100%, 0 100%)"
              : "polygon(7% 0, 100% 0, 100% 100%, 0% 100%)",
          }}
        >
          <img
            src="/login-bg.svg"
            alt={tCommon("app.title", { defaultValue: "Dashboard" })}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, color-mix(in oklab, var(--brand-darker) 82%, transparent) 0%, color-mix(in oklab, var(--brand-dark) 25%, transparent) 48%, color-mix(in oklab, var(--brand-darker) 45%, transparent) 100%)",
            }}
            aria-hidden="true"
          />

          {/* Top Bar inside Artwork */}
          <div className="relative z-10 flex items-center justify-between gap-3 ps-6">
            <span className="text-sm font-semibold tracking-tight text-white/95 drop-shadow-sm">
              {tCommon("app.title", { defaultValue: "Dashboard" })}
            </span>

            <a
              href={websiteUrl}
              {...(isExternalWebsite
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/10 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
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

          {/* Bottom Author / Headline Block (Left in AR, Right in EN) */}
          <div className="relative z-10 flex items-center justify-end gap-3 ps-6">
            <div className="flex flex-row-reverse items-center gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/15 text-white ring-2 ring-white/25 backdrop-blur-md">
                <LayoutDashboard className="size-5" aria-hidden="true" />
              </span>
              <div className="text-end leading-tight">
                <p className="text-sm font-bold text-white">
                  {t("heroHeadline", {
                    defaultValue: "Manage Operations With Precision",
                  })}
                </p>
                <p className="mt-0.5 text-xs text-white/75">
                  {t("poweredBy", { defaultValue: "Admin Control Panel" })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
