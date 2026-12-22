import type { JSX, ReactNode } from "react";
import {
  LayoutDashboard,
  Palette,
  PanelLeftClose,
  PanelLeftOpen,
  UserCircle,
  X,
  type LucideIcon,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";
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
  onNavigate?: () => void;
}

export function useDefaultSidebarItems(): SidebarNavItem[] {
  const { t } = useTranslation("common");

  return [
    {
      id: "dashboard",
      label: t("nav.dashboard", { defaultValue: "Dashboard" }),
      to: "/",
      icon: LayoutDashboard,
      end: true,
    },
    {
      id: "appearance",
      label: t("nav.appearance", { defaultValue: "Appearance" }),
      to: "/appearance",
      icon: Palette,
    },
    {
      id: "profile",
      label: t("nav.profile", { defaultValue: "Profile" }),
      to: "/profile",
      icon: UserCircle,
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
              "group relative flex items-center rounded-lg py-2 text-start text-sm font-medium transition-all duration-150",
              collapsed ? "justify-center px-2" : "ps-3 pe-3",
              isBrand
                ? isActive
                  ? "bg-white/10 text-white shadow-sm ring-1 ring-white/15"
                  : "text-white/75 hover:bg-white/10 hover:text-white"
                : isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )
          }
        >
          {({ isActive }) => (
            <>
              {isActive && !collapsed ? (
                <span
                  className={cn(
                    "absolute inset-y-1.5 start-0 w-1 rounded-full",
                    isBrand ? "bg-[var(--brand-accent)]" : "bg-primary"
                  )}
                  aria-hidden="true"
                />
              ) : null}
              <Icon
                className={cn(
                  "size-4 shrink-0 transition-transform duration-150 group-hover:scale-105",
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
              {!collapsed && <span className="truncate">{item.label}</span>}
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
          isBrand ? "border-white/10" : "border-border",
          collapsed ? "justify-center" : "justify-between"
        )}
      >
        {!collapsed && (
          <div className="flex min-w-0 items-center gap-2.5 ps-1">
            {brandIcon ?? (
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold shadow-sm",
                  isBrand
                    ? "bg-white/15 text-white ring-1 ring-white/25"
                    : "bg-primary text-primary-foreground"
                )}
              >
                {brandTitle.charAt(0).toUpperCase()}
              </span>
            )}
            <span
              className={cn(
                "truncate text-start text-sm font-bold tracking-tight",
                isBrand ? "text-white" : "text-foreground"
              )}
            >
              {brandTitle}
            </span>
          </div>
        )}
        {headerAction}
      </div>

      <nav
        className={cn(
          "flex-1 space-y-4 overflow-y-auto p-3",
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
                        isBrand ? "text-white/45" : "text-muted-foreground/75"
                      )}
                    >
                      {t(`sidebar.groups.${groupId}`, {
                        defaultValue: groupId,
                      })}
                    </p>
                  ) : (
                    <div
                      className={cn(
                        "mx-2 my-1 border-t",
                        isBrand ? "border-white/10" : "border-border"
                      )}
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

/** Collapsible RTL/LTR navigation sidebar supporting branded dark and surface variants. */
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
    ? "bg-[var(--brand-darker)] text-white border-e border-white/10"
    : "bg-card text-card-foreground border-e border-border";

  const actionButtonClass = isBrand
    ? "text-white/75 hover:bg-white/10 hover:text-white"
    : "text-muted-foreground hover:bg-muted hover:text-foreground";

  return (
    <>
      <aside
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 transition-all duration-200 lg:flex lg:flex-col",
          asideSurfaceClass,
          collapsed ? "w-16" : "w-64"
        )}
      >
        <SidebarContent
          items={resolvedItems}
          collapsed={collapsed}
          brandTitle={resolvedBrandTitle}
          brandIcon={brandIcon}
          isBrand={isBrand}
          headerAction={
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label={
                collapsed
                  ? t("sidebar.expand", { defaultValue: "Expand sidebar" })
                  : t("sidebar.collapse", { defaultValue: "Collapse sidebar" })
              }
              className={cn(
                "inline-flex size-8 items-center justify-center rounded-md transition-colors",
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

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
            onClick={onMobileClose}
            aria-hidden="true"
          />
          <aside
            className={cn(
              "fixed inset-y-0 start-0 z-50 flex w-64 flex-col shadow-2xl transition-transform duration-200",
              asideSurfaceClass
            )}
          >
            <SidebarContent
              items={resolvedItems}
              collapsed={false}
              brandTitle={resolvedBrandTitle}
              brandIcon={brandIcon}
              isBrand={isBrand}
              onNavigate={onMobileClose}
              headerAction={
                <button
                  type="button"
                  onClick={onMobileClose}
                  aria-label={t("sidebar.close", {
                    defaultValue: "Close navigation menu",
                  })}
                  className={cn(
                    "inline-flex size-8 items-center justify-center rounded-md transition-colors",
                    actionButtonClass
                  )}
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
