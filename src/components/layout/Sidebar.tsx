import type { JSX, ReactNode } from "react";
import {
  LayoutDashboard,
  Palette,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  ShoppingBag,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";
import { SPRING_SNAPPY } from "@/components/motion/MotionPrimitives";
import { PermissionGuard } from "@/components/permissions-provider";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export interface SidebarNavItem {
  id: string;
  label: string;
  to: string;
  icon?: LucideIcon;
  permission?: string;
  end?: boolean;
  group?: string;
  badge?: string | number;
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
  pillLayoutId: string;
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
      id: "orders",
      label: t("nav.orders", { defaultValue: "Orders" }),
      to: "/orders",
      icon: ShoppingBag,
    },
    {
      id: "customers",
      label: t("nav.customers", { defaultValue: "Customers" }),
      to: "/customers",
      icon: Users,
    },
    {
      id: "appearance",
      label: t("nav.appearance", { defaultValue: "Appearance" }),
      to: "/appearance",
      icon: Palette,
    },
    {
      id: "settings",
      label: t("nav.settings", { defaultValue: "Settings" }),
      to: "/settings",
      icon: Settings,
    },
  ];
}

function SidebarContent({
  items,
  collapsed,
  brandTitle,
  brandIcon,
  headerAction,
  pillLayoutId,
  onNavigate,
}: SidebarContentProps): JSX.Element {
  const { t, i18n } = useTranslation("common");
  const isArabic = (i18n.resolvedLanguage ?? i18n.language ?? "ar").startsWith(
    "ar",
  );
  const tooltipSide = isArabic ? "left" : "right";

  const renderItem = (item: SidebarNavItem): JSX.Element => {
    const Icon = item.icon ?? LayoutDashboard;

    const linkElement = (
      <NavLink
        to={item.to}
        end={item.end}
        onClick={onNavigate}
        aria-label={collapsed ? item.label : undefined}
        className={({ isActive }) =>
          cn(
            "group relative flex h-10 items-center rounded-xl text-start text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
            collapsed ? "justify-center px-2" : "px-3",
            isActive
              ? "text-white"
              : "text-white/60 hover:bg-white/[0.07] hover:text-white",
          )
        }
      >
        {({ isActive }) => (
          <>
            {isActive ? (
              <motion.span
                layoutId={pillLayoutId}
                transition={SPRING_SNAPPY}
                className="absolute inset-0 rounded-xl bg-white/[0.12]"
                aria-hidden="true"
              />
            ) : null}
            <Icon
              className={cn(
                "relative z-10 size-[18px] shrink-0 transition-colors",
                !collapsed && "me-3",
                isActive ? "text-white" : "text-white/60 group-hover:text-white",
              )}
              aria-hidden="true"
            />
            {!collapsed ? (
              <span className="relative z-10 flex-1 truncate">{item.label}</span>
            ) : null}
            {!collapsed && item.badge !== undefined ? (
              <span className="relative z-10 ms-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white/90 px-1.5 text-[10px] font-bold tabular-nums text-[#14171f]">
                {item.badge}
              </span>
            ) : null}
          </>
        )}
      </NavLink>
    );

    return (
      <PermissionGuard
        key={item.id}
        permission={item.permission}
        type="element"
      >
        {collapsed ? (
          <Tooltip>
            <TooltipTrigger asChild>{linkElement}</TooltipTrigger>
            <TooltipContent side={tooltipSide}>{item.label}</TooltipContent>
          </Tooltip>
        ) : (
          linkElement
        )}
      </PermissionGuard>
    );
  };

  return (
    <div className="flex h-full flex-col px-3 py-5">
      {/* Top Brand Logo + Collapse Control */}
      <div
        className={cn(
          "mb-6 flex items-center px-1",
          collapsed ? "flex-col gap-3" : "justify-between gap-2",
        )}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          {brandIcon ?? (
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-extrabold text-[#14171f] shadow-xs">
              {brandTitle.charAt(0).toUpperCase()}
            </span>
          )}
          {!collapsed ? (
            <span className="truncate text-start text-sm font-bold tracking-tight text-white">
              {brandTitle}
            </span>
          ) : null}
        </div>
        {headerAction}
      </div>

      {/* Main Navigation (including Settings; bottom stays empty) */}
      <nav
        aria-label={t("sidebar.navigation", {
          defaultValue: "Main navigation",
        })}
        className="sidebar-scrollbar flex-1 space-y-1.5 overflow-y-auto overflow-x-hidden"
      >
        {items.map(renderItem)}
      </nav>
    </div>
  );
}

/** Deep-ink navigation sidebar with clean top logo, vertical nav including Settings, and empty bottom. */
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
  const defaultItems = useDefaultSidebarItems();

  const resolvedBrandTitle =
    brandTitle ?? t("app.title", { defaultValue: "Dashboard" });
  const resolvedItems = items ?? defaultItems;

  return (
    <TooltipProvider delayDuration={150}>
      <aside
        className={cn(
          "wallet-sidebar sticky top-0 hidden h-screen shrink-0 transition-[width] duration-200 ease-out lg:flex lg:flex-col",
          collapsed ? "w-[4.5rem]" : "w-60",
        )}
      >
        <SidebarContent
          items={resolvedItems}
          collapsed={collapsed}
          brandTitle={resolvedBrandTitle}
          brandIcon={brandIcon}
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
              className="inline-flex size-8 items-center justify-center rounded-lg text-white/60 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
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
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
            onClick={onMobileClose}
            aria-hidden="true"
          />
          <aside className="wallet-sidebar fixed inset-y-0 start-0 z-50 flex w-60 max-w-[82vw] flex-col border-e shadow-2xl transition-transform duration-200">
            <SidebarContent
              items={resolvedItems}
              collapsed={false}
              brandTitle={resolvedBrandTitle}
              brandIcon={brandIcon}
              pillLayoutId="sidebar-mobile-active-pill"
              onNavigate={onMobileClose}
              headerAction={
                <button
                  type="button"
                  onClick={onMobileClose}
                  aria-label={t("sidebar.close", {
                    defaultValue: "Close navigation menu",
                  })}
                  className="inline-flex size-8 items-center justify-center rounded-lg text-white/60 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              }
            />
          </aside>
        </div>
      ) : null}
    </TooltipProvider>
  );
}
