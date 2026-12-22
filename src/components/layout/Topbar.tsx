import { useEffect, useRef, useState, type JSX, type ReactNode } from "react";
import {
  ChevronDown,
  LogOut,
  Menu,
  Moon,
  Palette,
  Search,
  Sun,
  User,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import {
  AlertsBellPopover,
  type AlertNotificationItem,
} from "@/features/auth/components/AlertsBellPopover";
import {
  markAllNotificationsRead,
  markNotificationRead,
  useLiveNotifications,
} from "@/features/notifications/store";
import { removeToken } from "@/lib/auth";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

export interface TopbarProps {
  onMobileMenuOpen: () => void;
  onCommandPaletteOpen?: () => void;
  title?: string;
  actions?: ReactNode;
}

/** Frosted Apple-inspired sticky topbar with search pill, AR/EN toggle, theme toggle, alerts, and user menu. */
export function Topbar({
  onMobileMenuOpen,
  onCommandPaletteOpen,
  title,
  actions,
}: TopbarProps): JSX.Element {
  const { t, i18n } = useTranslation("common");
  const navigate = useNavigate();
  const { resolvedMode, toggleMode } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const liveNotifications = useLiveNotifications();

  function handleSelectAlert(item: AlertNotificationItem): void {
    markNotificationRead(item.id);
    const matched = liveNotifications.find((n) => n.id === item.id);
    if (matched?.url) {
      navigate(matched.url);
    }
  }

  const currentLang = (
    i18n.resolvedLanguage ?? i18n.language ?? "ar"
  ).startsWith("en")
    ? "en"
    : "ar";
  const nextLang = currentLang === "ar" ? "en" : "ar";

  useEffect(() => {
    if (!menuOpen) return;

    function handlePointerDown(event: MouseEvent): void {
      if (
        menuRef.current &&
        event.target instanceof Node &&
        !menuRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent): void {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  function handleLanguageSwitch(): void {
    void i18n.changeLanguage(nextLang);
  }

  function handleLogout(): void {
    setMenuOpen(false);
    removeToken();
    navigate("/login", { replace: true });
  }

  return (
    <header className="glass-surface sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-2 border-b border-border/60 px-3 text-card-foreground sm:px-6">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onMobileMenuOpen}
          aria-label={t("topbar.openMenu", {
            defaultValue: "Open navigation menu",
          })}
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl border border-border/70 bg-background/70 text-foreground transition-colors hover:bg-muted lg:hidden"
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
            className="hidden h-9 w-56 items-center justify-between rounded-full border border-border/70 bg-muted/45 ps-3.5 pe-2.5 text-xs text-muted-foreground transition-all hover:border-border hover:bg-background/80 hover:text-foreground md:inline-flex lg:w-72"
          >
            <span className="flex items-center gap-2 truncate">
              <Search className="size-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">
                {t("commandPalette.trigger", { defaultValue: "Quick jump..." })}
              </span>
            </span>
            <kbd className="ms-2 shrink-0 rounded-md border border-border/70 bg-background/90 px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
              ⌘K
            </kbd>
          </button>
        ) : null}

        {title ? (
          <h1 className="truncate text-start text-base font-semibold tracking-tight text-foreground">
            {title}
          </h1>
        ) : null}
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        {actions}

        {onCommandPaletteOpen ? (
          <button
            type="button"
            onClick={onCommandPaletteOpen}
            aria-label={t("commandPalette.title", {
              defaultValue: "Quick Navigation",
            })}
            className="inline-flex size-9 items-center justify-center rounded-full border border-border/70 bg-background/70 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground md:hidden"
          >
            <Search className="size-4" aria-hidden="true" />
          </button>
        ) : null}

        <button
          type="button"
          onClick={handleLanguageSwitch}
          aria-label={t("topbar.switchLanguage", {
            defaultValue: "Switch language",
          })}
          title={t("topbar.switchLanguage", {
            defaultValue: "Switch language",
          })}
          className="inline-flex h-9 items-center justify-center rounded-full border border-border/70 bg-background/70 px-3 text-xs font-semibold tracking-wide text-foreground transition-colors hover:bg-muted"
        >
          {nextLang === "en" ? "EN" : "AR"}
        </button>

        <button
          type="button"
          onClick={toggleMode}
          data-testid="theme-toggle"
          aria-label={t("topbar.toggleTheme", { defaultValue: "Toggle theme" })}
          title={t("topbar.toggleTheme", { defaultValue: "Toggle theme" })}
          className="inline-flex size-9 items-center justify-center rounded-full border border-border/70 bg-background/70 text-foreground transition-colors hover:bg-muted"
        >
          {resolvedMode === "dark" ? (
            <Sun className="size-4 text-warning" aria-hidden="true" />
          ) : (
            <Moon className="size-4" aria-hidden="true" />
          )}
        </button>

        <AlertsBellPopover
          items={liveNotifications}
          onSelectItem={handleSelectAlert}
          onMarkAllRead={markAllNotificationsRead}
        />

        <div ref={menuRef} className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            aria-label={t("topbar.userMenu", { defaultValue: "User menu" })}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border/70 bg-background/70 ps-1.5 pe-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <span className="flex size-6 items-center justify-center rounded-full bg-primary/15 text-primary">
              <User className="size-3.5" aria-hidden="true" />
            </span>
            <ChevronDown
              className={cn(
                "size-3.5 text-muted-foreground transition-transform duration-150",
                menuOpen && "rotate-180"
              )}
              aria-hidden="true"
            />
          </button>

          {menuOpen ? (
            <div
              role="menu"
              className="glass-surface apple-elevated absolute end-0 mt-2 w-48 overflow-hidden rounded-2xl border border-border/70 p-1.5 text-card-foreground"
            >
              <Link
                to="/profile"
                role="menuitem"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-start text-sm font-medium text-foreground transition-colors hover:bg-muted/80"
              >
                <User
                  className="size-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                <span className="truncate">
                  {t("topbar.profile", { defaultValue: "Profile" })}
                </span>
              </Link>
              <Link
                to="/appearance"
                role="menuitem"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-start text-sm font-medium text-foreground transition-colors hover:bg-muted/80"
              >
                <Palette
                  className="size-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                <span className="truncate">
                  {t("nav.appearance", { defaultValue: "Appearance" })}
                </span>
              </Link>
              <div className="my-1 border-t border-border/60" aria-hidden="true" />
              <button
                type="button"
                role="menuitem"
                onClick={handleLogout}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-start text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
              >
                <LogOut
                  className="size-4 shrink-0 rtl:rotate-180"
                  aria-hidden="true"
                />
                <span className="truncate">
                  {t("auth.logout", { defaultValue: "Logout" })}
                </span>
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
