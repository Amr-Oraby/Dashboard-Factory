import type { JSX, ReactNode } from "react";
import {
  LayoutDashboard,
  Palette,
  PanelLeftClose,
  PanelLeftOpen,
  ShoppingBag,
  UserCircle,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";
import { SPRING_SNAPPY } from "@/components/motion/MotionPrimitives";
import {
  PermissionGuard,
  usePermissions,
} from "@/components/permissions-provider";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

export interface SidebarNavItem {
  id: string;
  label: string;
  to: string;
  icon?: LucideIcon;
  permission?: string;
  end?: boolean;
  group?: string;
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
  isBrand: boolean;
  pillLayoutId: string;
  onNavigate?: () => void;
}

const DEFAULT_GROUP_LABELS: Record<string, string> = {
  overview: "Overview",
  operations: "Operations",
  system: "System",
};

export function useDefaultSidebarItems(): SidebarNavItem[] {
  const { t } = useTranslation("common");

  return [
    {
      id: "dashboard",
      label: t("nav.dashboard", { defaultValue: "Dashboard" }),
      to: "/",
      icon: LayoutDashboard,
      end: true,
      group: "overview",
    },
    {
      id: "orders",
      label: t("nav.orders", { defaultValue: "Orders" }),
      to: "/orders",
      icon: ShoppingBag,
      group: "operations",
    },
    {
      id: "customers",
      label: t("nav.customers", { defaultValue: "Customers" }),
      to: "/customers",
      icon: Users,
      group: "operations",
    },
    {
      id: "appearance",
      label: t("nav.appearance", { defaultValue: "Appearance" }),
      to: "/appearance",
      icon: Palette,
      group: "system",
    },
    {
      id: "profile",
      label: t("nav.profile", { defaultValue: "Profile" }),
      to: "/profile",
      icon: UserCircle,
      group: "system",
    },
  ];
}

function SidebarContent({
  items,
  collapsed,
  brandTitle,
  brandIcon,
  headerAction,
  isBrand,
  pillLayoutId,
  onNavigate,
}: SidebarContentProps): JSX.Element {
  const { t } = useTranslation("common");
  const { hasPermission } = usePermissions();

  const groups = items.reduce<string[]>((acc, item) => {
    if (item.group && !acc.includes(item.group)) {
      acc.push(item.group);
    }
    return acc;
  }, []);
  const hasGroups = groups.length > 0;

  const renderItem = (item: SidebarNavItem): JSX.Element => {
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
              "group relative flex items-center rounded-xl py-2 text-start text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              collapsed ? "justify-center px-2" : "ps-3 pe-3",
              isBrand
                ? isActive
                  ? "text-white"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
                : isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
            )
          }
        >
          {({ isActive }) => (
            <>
              {isActive ? (
                <motion.span
                  layoutId={pillLayoutId}
                  transition={SPRING_SNAPPY}
                  className={cn(
                    "absolute inset-0 rounded-xl shadow-xs",
                    isBrand
                      ? "bg-white/15 ring-1 ring-white/20"
                      : "bg-primary/10 ring-1 ring-primary/15"
                  )}
                  aria-hidden="true"
                />
              ) : null}
              {isActive && !collapsed ? (
                <motion.span
                  layoutId={`${pillLayoutId}-bar`}
                  transition={SPRING_SNAPPY}
                  className={cn(
                    "absolute inset-y-2 start-0.5 z-10 w-0.5 rounded-full",
                    isBrand ? "bg-[var(--brand-accent)]" : "bg-primary"
                  )}
                  aria-hidden="true"
                />
              ) : null}
              <Icon
                className={cn(
                  "relative z-10 size-4 shrink-0 transition-transform duration-150 group-hover:scale-105",
                  !collapsed && "me-3",
                  isBrand
                    ? isActive
                      ? "text-white"
                      : "text-white/70 group-hover:text-white"
                    : isActive
                      ? "text-primary"
                      : "text-muted-foreground group-hover:text-foreground"
                )}
                aria-hidden="true"
              />
              {!collapsed ? (
                <span className="relative z-10 truncate">{item.label}</span>
              ) : null}
            </>
          )}
        </NavLink>
      </PermissionGuard>
    );
  };

  return (
    <div className="flex h-full flex-col">
      <div
        className={cn(
          "flex h-16 shrink-0 items-center border-b px-3",
          isBrand ? "border-white/10" : "border-border/60",
          collapsed ? "justify-center" : "justify-between"
        )}
      >
        {!collapsed ? (
          <div className="flex min-w-0 items-center gap-2.5 ps-1">
            {brandIcon ?? (
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-xl text-sm font-semibold shadow-sm",
                  isBrand
                    ? "bg-white/15 text-white ring-1 ring-white/25"
                    : "bg-primary text-primary-foreground shadow-primary/20"
                )}
              >
                {brandTitle.charAt(0).toUpperCase()}
              </span>
            )}
            <span
              className={cn(
                "truncate text-start text-sm font-semibold tracking-tight",
                isBrand ? "text-white" : "text-foreground"
              )}
            >
              {brandTitle}
            </span>
          </div>
        ) : null}
        {headerAction}
      </div>

      <nav
        aria-label={t("sidebar.navigation", {
          defaultValue: "Main navigation",
        })}
        className={cn(
          "flex-1 space-y-5 overflow-y-auto overflow-x-hidden p-3",
          isBrand && "sidebar-scrollbar"
        )}
      >
        {hasGroups
          ? groups.map((groupId) => {
              const groupItems = items.filter((item) => item.group === groupId);
              const hasVisibleItem = groupItems.some((item) =>
                item.permission ? hasPermission(item.permission) : true
              );
              if (!hasVisibleItem) return null;

              return (
                <div key={groupId} className="space-y-1">
                  {!collapsed ? (
                    <p
                      className={cn(
                        "px-3 pb-1 text-start text-[11px] font-semibold uppercase tracking-wider",
                        isBrand ? "text-white/45" : "text-muted-foreground/70"
                      )}
                    >
                      {t(`sidebar.groups.${groupId}`, {
                        defaultValue: DEFAULT_GROUP_LABELS[groupId] ?? groupId,
                      })}
                    </p>
                  ) : (
                    <div
                      className={cn(
                        "mx-2 my-1.5 border-t",
                        isBrand ? "border-white/10" : "border-border/60"
                      )}
                      aria-hidden="true"
                    />
                  )}
                  {groupItems.map(renderItem)}
                </div>
              );
            })
          : items.map(renderItem)}
      </nav>
    </div>
  );
}

/** Collapsible RTL/LTR Apple-inspired navigation sidebar supporting frosted surface and branded dark variants. */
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
  const { config } = useTheme();
  const defaultItems = useDefaultSidebarItems();

  const isBrand = config.sidebarVariant === "brand";
  const resolvedBrandTitle =
    brandTitle ?? t("app.title", { defaultValue: "Dashboard" });
  const resolvedItems = items ?? defaultItems;

  const asideSurfaceClass = isBrand
    ? "brand-gradient text-white border-e border-white/10"
    : "glass-surface text-card-foreground border-e border-border/70";

  const actionButtonClass = isBrand
    ? "text-white/75 hover:bg-white/10 hover:text-white"
    : "text-muted-foreground hover:bg-muted/80 hover:text-foreground";

  return (
    <>
      <aside
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 transition-[width] duration-200 ease-out lg:flex lg:flex-col",
          asideSurfaceClass,
          collapsed ? "w-[4.25rem]" : "w-64"
        )}
      >
        <SidebarContent
          items={resolvedItems}
          collapsed={collapsed}
          brandTitle={resolvedBrandTitle}
          brandIcon={brandIcon}
          isBrand={isBrand}
          pillLayoutId="sidebar-active-pill"
          headerAction={
            <button
              type="button"
              onClick={onToggleCollapse}
              title={
                collapsed
                  ? t("sidebar.expand", { defaultValue: "Expand sidebar" })
                  : t("sidebar.collapse", { defaultValue: "Collapse sidebar" })
              }
              aria-label={
                collapsed
                  ? t("sidebar.expand", { defaultValue: "Expand sidebar" })
                  : t("sidebar.collapse", { defaultValue: "Collapse sidebar" })
              }
              className={cn(
                "inline-flex size-8 items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                actionButtonClass
              )}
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

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-xs transition-opacity"
            onClick={onMobileClose}
            aria-hidden="true"
          />
          <aside
            className={cn(
              "fixed inset-y-0 start-0 z-50 flex w-64 max-w-[82vw] flex-col shadow-2xl transition-transform duration-200",
              asideSurfaceClass
            )}
          >
            <SidebarContent
              items={resolvedItems}
              collapsed={false}
              brandTitle={resolvedBrandTitle}
              brandIcon={brandIcon}
              isBrand={isBrand}
              pillLayoutId="sidebar-mobile-active-pill"
              onNavigate={onMobileClose}
              headerAction={
                <button
                  type="button"
                  onClick={onMobileClose}
                  aria-label={t("sidebar.close", {
                    defaultValue: "Close navigation menu",
                  })}
                  className={cn(
                    "inline-flex size-8 items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    actionButtonClass
                  )}
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              }
            />
          </aside>
        </div>
      ) : null}
    </>
  );
}
