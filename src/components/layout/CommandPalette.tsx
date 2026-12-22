import { useEffect, useMemo, useState, type JSX } from "react";
import {
  LayoutDashboard,
  Palette,
  Search,
  ShoppingBag,
  UserCircle,
  Users,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import type { SidebarNavItem } from "@/components/layout/Sidebar";
import { usePermissions } from "@/components/permissions-provider";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: SidebarNavItem[];
}

/** Permission-filtered frosted Cmd+K / Ctrl+K quick navigation palette. */
export function CommandPalette({
  open,
  onOpenChange,
  items,
}: CommandPaletteProps): JSX.Element {
  const { t } = useTranslation("common");
  const navigate = useNavigate();
  const { hasPermission } = usePermissions();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  const quickNavEntries = useMemo<SidebarNavItem[]>(() => {
    const coreEntries: SidebarNavItem[] = [
      {
        id: "quick-dashboard",
        label: t("nav.dashboard", { defaultValue: "Dashboard" }),
        to: "/",
        icon: LayoutDashboard,
        end: true,
      },
      {
        id: "quick-orders",
        label: t("nav.orders", { defaultValue: "Orders" }),
        to: "/orders",
        icon: ShoppingBag,
      },
      {
        id: "quick-customers",
        label: t("nav.customers", { defaultValue: "Customers" }),
        to: "/customers",
        icon: Users,
      },
      {
        id: "quick-appearance",
        label: t("nav.appearance", { defaultValue: "Appearance Studio" }),
        to: "/appearance",
        icon: Palette,
      },
      {
        id: "quick-profile",
        label: t("nav.profile", { defaultValue: "Profile" }),
        to: "/profile",
        icon: UserCircle,
      },
    ];

    const merged = [...items];
    const seenPaths = new Set(items.map((item) => item.to));
    for (const entry of coreEntries) {
      if (!seenPaths.has(entry.to)) {
        merged.push(entry);
        seenPaths.add(entry.to);
      }
    }
    return merged;
  }, [items, t]);

  const permittedItems = useMemo(
    () =>
      quickNavEntries.filter((item) =>
        item.permission ? hasPermission(item.permission) : true
      ),
    [quickNavEntries, hasPermission]
  );

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return permittedItems;
    return permittedItems.filter(
      (item) =>
        item.label.toLowerCase().includes(normalized) ||
        item.to.toLowerCase().includes(normalized)
    );
  }, [permittedItems, query]);

  const handleSelect = (to: string): void => {
    onOpenChange(false);
    setQuery("");
    navigate(to);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        if (!next) setQuery("");
      }}
    >
      <DialogContent
        data-testid="command-palette-dialog"
        className="glass-surface apple-elevated max-w-lg gap-3 rounded-2xl border border-border/70 p-4"
      >
        <DialogHeader className="sr-only">
          <DialogTitle>
            {t("commandPalette.title", { defaultValue: "Quick Navigation" })}
          </DialogTitle>
          <DialogDescription>
            {t("commandPalette.description", {
              defaultValue: "Jump to any permitted dashboard page",
            })}
          </DialogDescription>
        </DialogHeader>

        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 start-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("commandPalette.placeholder", {
              defaultValue: "Search pages and modules...",
            })}
            autoFocus
            className="rounded-xl border-border/70 bg-background/70 ps-9"
          />
        </div>

        <div className="max-h-72 space-y-1 overflow-y-auto py-1">
          {filteredItems.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              {t("commandPalette.empty", { defaultValue: "No matching pages." })}
            </p>
          ) : (
            filteredItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.to)}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-start text-sm font-medium text-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    {Icon ? (
                      <Icon
                        className="size-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span className="ms-2 shrink-0 rounded-md border border-border/60 bg-muted/60 px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                    {item.to}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
