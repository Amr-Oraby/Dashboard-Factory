import type { JSX, ReactNode } from "react";
import { Languages, LogOut, Menu } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { removeToken } from "@/lib/auth";

export interface TopbarProps {
  onMobileMenuOpen: () => void;
  title?: string;
  actions?: ReactNode;
}

/** Dashboard top navigation bar with mobile menu trigger, language toggle, and logout. */
export function Topbar({
  onMobileMenuOpen,
  title,
  actions,
}: TopbarProps): JSX.Element {
  const { t, i18n } = useTranslation("common");
  const navigate = useNavigate();

  const currentLang = (i18n.resolvedLanguage ?? i18n.language ?? "ar").startsWith(
    "en"
  )
    ? "en"
    : "ar";
  const nextLang = currentLang === "ar" ? "en" : "ar";

  function handleLanguageSwitch(): void {
    void i18n.changeLanguage(nextLang);
  }

  function handleLogout(): void {
    removeToken();
    navigate("/login", { replace: true });
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-border bg-card px-4 text-card-foreground sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMobileMenuOpen}
          aria-label={t("topbar.openMenu", {
            defaultValue: "Open navigation menu",
          })}
          className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors hover:bg-muted lg:hidden"
        >
          <Menu className="size-4" aria-hidden="true" />
        </button>

        {title && (
          <h1 className="truncate text-start text-base font-semibold text-foreground">
            {title}
          </h1>
        )}
      </div>

      <div className="flex items-center gap-2">
        {actions}

        <button
          type="button"
          onClick={handleLanguageSwitch}
          aria-label={t("topbar.switchLanguage", {
            defaultValue: "Switch language",
          })}
          className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-background px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
        >
          <Languages className="me-1.5 size-4" aria-hidden="true" />
          <span>
            {nextLang === "en"
              ? t("language.en", { defaultValue: "English" })
              : t("language.ar", { defaultValue: "العربية" })}
          </span>
        </button>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-background px-3 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
        >
          <LogOut className="me-1.5 size-4 rtl:rotate-180" aria-hidden="true" />
          <span>{t("auth.logout", { defaultValue: "Logout" })}</span>
        </button>
      </div>
    </header>
  );
}
