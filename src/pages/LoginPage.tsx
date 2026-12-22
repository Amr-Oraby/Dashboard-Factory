import { useTranslation } from "react-i18next";
import { ArrowLeft, Languages, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LoginForm } from "@/features/auth/components/LoginForm";

export function LoginPage() {
  const { t, i18n } = useTranslation("auth");
  const { t: tCommon } = useTranslation("common");
  const isArabic = (i18n.resolvedLanguage ?? i18n.language ?? "ar").startsWith(
    "ar"
  );

  const websiteUrl =
    (import.meta.env.VITE_WEBSITE_URL as string | undefined)?.trim() || "#";
  const isExternalWebsite =
    websiteUrl.startsWith("http://") || websiteUrl.startsWith("https://");

  const handleToggleLanguage = () => {
    void i18n.changeLanguage(isArabic ? "en" : "ar");
  };

  return (
    <div
      className="dark relative flex min-h-screen items-center justify-center overflow-hidden p-4 text-foreground sm:p-6 lg:p-10"
      style={{
        background:
          "linear-gradient(135deg, var(--brand-darker) 0%, var(--brand-dark) 52%, color-mix(in oklab, var(--primary) 34%, var(--brand-darker)) 100%)",
      }}
    >
      {/* Subtle Brand Glows driven by active theme CSS variables */}
      <div
        className="pointer-events-none absolute -top-36 start-1/4 size-[460px] rounded-full opacity-35 blur-3xl"
        style={{ backgroundColor: "var(--primary)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-36 end-1/4 size-[420px] rounded-full opacity-25 blur-3xl"
        style={{ backgroundColor: "var(--brand-accent)" }}
        aria-hidden="true"
      />

      <div
        className="relative z-10 grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-white/10 p-2.5 shadow-2xl shadow-black/50 backdrop-blur-md sm:p-3 lg:grid-cols-12"
        style={{
          backgroundColor:
            "color-mix(in oklab, var(--brand-dark) 92%, black 8%)",
        }}
      >
        {/* Static Hero Showcase Panel */}
        <div
          className="relative hidden min-h-[560px] flex-col justify-between overflow-hidden rounded-2xl p-7 text-white lg:col-span-6 lg:flex"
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
                "linear-gradient(to top, color-mix(in oklab, var(--brand-darker) 82%, transparent) 0%, color-mix(in oklab, var(--primary) 20%, transparent) 48%, color-mix(in oklab, var(--brand-darker) 28%, transparent) 100%)",
            }}
            aria-hidden="true"
          />

          {/* Top Bar inside Showcase */}
          <div className="relative z-10 flex items-center justify-between gap-3">
            <span className="text-base font-bold tracking-tight text-white drop-shadow-sm">
              {tCommon("app.title", { defaultValue: "Dashboard" })}
            </span>

            <a
              href={websiteUrl}
              {...(isExternalWebsite
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3.5 py-1.5 text-xs font-medium text-white ring-1 ring-white/25 backdrop-blur-md transition-colors hover:bg-black/45"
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
          <div className="relative z-10 text-center">
            <h2 className="mx-auto max-w-sm text-2xl font-bold leading-snug text-white">
              {t("heroHeadline", {
                defaultValue: "Manage Operations With Precision",
              })}
            </h2>
          </div>
        </div>

        {/* Form Panel (Dark Only) */}
        <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-6 lg:p-10">
          {/* Top Controls */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 lg:hidden">
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                <LayoutDashboard className="size-4" aria-hidden="true" />
              </span>
              <span className="text-sm font-bold text-foreground">
                {tCommon("app.title", { defaultValue: "Dashboard" })}
              </span>
            </div>

            <div className="ms-auto flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleToggleLanguage}
                className="rounded-xl border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white"
              >
                <Languages className="me-1.5 size-4" aria-hidden="true" />
                {isArabic
                  ? t("switchToEnglish", { defaultValue: "English" })
                  : t("switchToArabic", { defaultValue: "العربية" })}
              </Button>
            </div>
          </div>

          {/* Centered Form */}
          <div className="mx-auto my-auto w-full max-w-xs space-y-4 py-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="space-y-1 text-start">
              <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                {t("loginTitle", { defaultValue: "Sign in" })}
              </h1>
              <p className="text-xs text-muted-foreground">
                {t("loginSubtitle", {
                  defaultValue:
                    "Enter your credentials to access the dashboard",
                })}
              </p>
            </div>

            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
}
