import type { JSX, ReactNode } from "react";
import {
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  X,
  type LucideIcon,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";
import { PermissionGuard } from "@/components/permissions-provider";
import { cn } from "@/lib/utils";

export interface SidebarNavItem {
  id: string;
  label: string;
  to: string;
  icon?: LucideIcon;
  permission?: string;
  end?: boolean;
}

export interface SidebarProps {
  items?: SidebarNavItem[];
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
  brandTitle?: string;
  brandIcon?: ReactNode;
}

interface SidebarContentProps {
  items: SidebarNavItem[];
  collapsed: boolean;
  brandTitle: string;
  brandIcon?: ReactNode;
  headerAction: ReactNode;
  onNavigate?: () => void;
}

function SidebarContent({
  items,
  collapsed,
  brandTitle,
  brandIcon,
  headerAction,
  onNavigate,
}: SidebarContentProps): JSX.Element {
  return (
    <div className="flex h-full flex-col">
      <div
        className={cn(
          "flex h-16 shrink-0 items-center border-b border-border px-3",
          collapsed ? "justify-center" : "justify-between"
        )}
      >
        {!collapsed && (
          <div className="flex min-w-0 items-center gap-2.5 ps-1">
            {brandIcon ?? (
              <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground">
                {brandTitle.charAt(0).toUpperCase()}
              </span>
            )}
            <span className="truncate text-start text-sm font-semibold text-foreground">
              {brandTitle}
            </span>
          </div>
        )}
        {headerAction}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {items.map((item) => {
          const Icon = item.icon ?? LayoutDashboard;
          return (
            <PermissionGuard
              key={item.id}
              permission={item.permission}
              type="element"
            >
              <NavLink
                to={item.to}
                end={item.end}
                onClick={onNavigate}
                title={collapsed ? item.label : undefined}
                aria-label={collapsed ? item.label : undefined}
                className={({ isActive }) =>
                  cn(
                    "flex items-center rounded-md py-2 text-start text-sm font-medium transition-colors",
                    collapsed ? "justify-center px-2" : "ps-3 pe-3",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )
                }
              >
                <Icon
                  className={cn("size-4 shrink-0", !collapsed && "me-3")}
                  aria-hidden="true"
                />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </NavLink>
            </PermissionGuard>
          );
        })}
      </nav>
    </div>
  );
}

/** Collapsible RTL/LTR navigation sidebar with desktop rail and mobile drawer modes. */
export function Sidebar({
  items,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onMobileClose,
  brandTitle,
  brandIcon,
}: SidebarProps): JSX.Element {
  const { t } = useTranslation("common");

  const resolvedBrandTitle =
    brandTitle ?? t("app.title", { defaultValue: "Dashboard" });

  const resolvedItems: SidebarNavItem[] = items ?? [
    {
      id: "dashboard",
      label: t("nav.dashboard", { defaultValue: "Dashboard" }),
      to: "/",
      icon: LayoutDashboard,
      end: true,
    },
  ];

  return (
    <>
      <aside
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 border-e border-border bg-card text-card-foreground transition-all duration-200 lg:flex lg:flex-col",
          collapsed ? "w-16" : "w-64"
        )}
      >
        <SidebarContent
          items={resolvedItems}
          collapsed={collapsed}
          brandTitle={resolvedBrandTitle}
          brandIcon={brandIcon}
          headerAction={
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label={
                collapsed
                  ? t("sidebar.expand", { defaultValue: "Expand sidebar" })
                  : t("sidebar.collapse", { defaultValue: "Collapse sidebar" })
              }
              className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {collapsed ? (
                <PanelLeftOpen
                  className="size-4 rtl:rotate-180"
                  aria-hidden="true"
                />
              ) : (
                <PanelLeftClose
                  className="size-4 rtl:rotate-180"
                  aria-hidden="true"
                />
              )}
            </button>
          }
        />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-foreground/20 backdrop-blur-xs"
            onClick={onMobileClose}
            aria-hidden="true"
          />
          <aside className="fixed inset-y-0 start-0 z-50 flex w-64 flex-col border-e border-border bg-card text-card-foreground shadow-lg">
            <SidebarContent
              items={resolvedItems}
              collapsed={false}
              brandTitle={resolvedBrandTitle}
              brandIcon={brandIcon}
              onNavigate={onMobileClose}
              headerAction={
                <button
                  type="button"
                  onClick={onMobileClose}
                  aria-label={t("sidebar.close", {
                    defaultValue: "Close navigation menu",
                  })}
                  className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              }
            />
          </aside>
        </div>
      )}
    </>
  );
}
