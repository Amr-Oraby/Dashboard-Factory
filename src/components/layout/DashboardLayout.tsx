import { useState, type JSX, type ReactNode } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { CommandPalette } from "@/components/layout/CommandPalette";
import {
  Sidebar,
  useDefaultSidebarItems,
  type SidebarNavItem,
} from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { PageTransition } from "@/components/motion/MotionPrimitives";
import { PushNotificationListener } from "@/features/notifications/components/PushNotificationListener";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

export interface DashboardLayoutProps {
  navItems?: SidebarNavItem[];
  brandTitle?: string;
  brandIcon?: ReactNode;
  topbarTitle?: string;
  topbarActions?: ReactNode;
  children?: ReactNode;
}

/** Responsive Apple-inspired RTL/LTR dashboard shell combining Sidebar, Topbar, CommandPalette, and transitioned main content. */
export function DashboardLayout({
  navItems,
  brandTitle,
  brandIcon,
  topbarTitle,
  topbarActions,
  children,
}: DashboardLayoutProps): JSX.Element {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const location = useLocation();
  const defaultNavItems = useDefaultSidebarItems();
  const { config } = useTheme();

  const resolvedNavItems = navItems ?? defaultNavItems;
  const isCompact = config.density === "compact";

  return (
    <div
      data-density={config.density}
      className="flex min-h-screen w-full overflow-x-clip bg-background text-foreground"
    >
      <Sidebar
        items={resolvedNavItems}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((prev) => !prev)}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
        brandTitle={brandTitle}
        brandIcon={brandIcon}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          onMobileMenuOpen={() => setMobileOpen(true)}
          onCommandPaletteOpen={() => setCommandOpen(true)}
          title={topbarTitle}
          actions={topbarActions}
        />
        <main
          className={cn(
            "mx-auto w-full max-w-[1600px] flex-1 min-w-0",
            isCompact ? "p-3 sm:p-4 lg:p-5" : "p-4 sm:p-6 lg:p-8"
          )}
        >
          <PageTransition key={location.pathname}>
            {children ?? <Outlet />}
          </PageTransition>
        </main>
      </div>

      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        items={resolvedNavItems}
      />

      <PushNotificationListener />
    </div>
  );
}
