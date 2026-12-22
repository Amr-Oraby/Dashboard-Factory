import type { JSX, ReactNode } from "react";
import { Languages, LogOut, Menu, Moon, Search, Sun, User } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { AlertsBellPopover } from "@/features/auth/components/AlertsBellPopover";
import { removeToken } from "@/lib/auth";
import { useTheme } from "@/lib/theme";

export interface TopbarProps {
  onMobileMenuOpen: () => void;
  onCommandPaletteOpen?: () => void;
  title?: string;
  actions?: ReactNode;
}

/** Frosted sticky dashboard topbar with command palette trigger, theme toggle, alerts, profile, language switch, and logout. */
export function Topbar({
  onMobileMenuOpen,
  onCommandPaletteOpen,
  title,
  actions,
}: TopbarProps): JSX.Element {
  const { t, i18n } = useTranslation("common");
  const navigate = useNavigate();
  const { resolvedMode, toggleMode } = useTheme();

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
    <header className="glass-surface sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-border/80 px-3 text-card-foreground sm:px-6">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onMobileMenuOpen}
          aria-label={t("topbar.openMenu", {
            defaultValue: "Open navigation menu",
          })}
          className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-background/80 text-foreground transition-colors hover:bg-muted lg:hidden"
        >
          <Menu className="size-4" aria-hidden="true" />
        </button>

        {onCommandPaletteOpen ? (
          <button
            type="button"
            onClick={onCommandPaletteOpen}
            data-testid="command-palette-trigger"
            aria-label={t("commandPalette.title", {
              defaultValue: "Quick Navigation",
            })}
            className="hidden h-9 w-56 items-center justify-between rounded-lg border border-border bg-background/70 px-3 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:bg-background hover:text-foreground md:inline-flex lg:w-64"
          >
            <span className="flex items-center gap-2 truncate">
              <Search className="size-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">
                {t("commandPalette.trigger", { defaultValue: "Quick jump..." })}
              </span>
            </span>
            <kbd className="ms-2 rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
              Ctrl+K
            </kbd>
          </button>
        ) : null}

        {title ? (
          <h1 className="truncate text-start text-base font-semibold text-foreground">
            {title}
          </h1>
        ) : null}
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2">
        {actions}

        <button
          type="button"
          onClick={toggleMode}
          data-testid="theme-toggle"
          aria-label={t("topbar.toggleTheme", { defaultValue: "Toggle theme" })}
          title={t("topbar.toggleTheme", { defaultValue: "Toggle theme" })}
          className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-background/80 text-foreground transition-colors hover:bg-muted"
        >
          {resolvedMode === "dark" ? (
            <Sun className="size-4 text-warning" aria-hidden="true" />
          ) : (
            <Moon className="size-4" aria-hidden="true" />
          )}
        </button>

        <AlertsBellPopover />

        <Link
          to="/profile"
          aria-label={t("topbar.profile", {
            defaultValue: "Profile",
          })}
          title={t("topbar.profile", {
            defaultValue: "Profile",
          })}
          className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-background/80 text-foreground transition-colors hover:bg-muted"
        >
          <User className="size-4" aria-hidden="true" />
        </Link>

        <button
          type="button"
          onClick={handleLanguageSwitch}
          aria-label={t("topbar.switchLanguage", {
            defaultValue: "Switch language",
          })}
          className="inline-flex h-9 items-center justify-center rounded-lg border border-border bg-background/80 px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted sm:px-3 sm:text-sm"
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
          aria-label={t("auth.logout", { defaultValue: "Logout" })}
          className="inline-flex h-9 items-center justify-center rounded-lg border border-border bg-background/80 px-2.5 text-xs font-medium text-destructive transition-colors hover:bg-destructive/10 sm:px-3 sm:text-sm"
        >
          <LogOut className="size-4 sm:me-1.5 rtl:rotate-180" aria-hidden="true" />
          <span className="hidden sm:inline">
            {t("auth.logout", { defaultValue: "Logout" })}
          </span>
        </button>
      </div>
    </header>
  );
}
