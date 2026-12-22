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
      className="wallet-sidebar flex h-screen w-full overflow-hidden"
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

      <div className="flex h-full min-w-0 flex-1 flex-col overflow-hidden">
        <Topbar
          onMobileMenuOpen={() => setMobileOpen(true)}
          onCommandPaletteOpen={() => setCommandOpen(true)}
          title={topbarTitle}
          actions={topbarActions}
        />

        {/* Framed inner workspace inset cleanly inside the fixed dark shell */}
        <div className="flex min-h-0 flex-1 overflow-hidden px-2 pb-2 lg:ps-0 lg:pe-3 lg:pb-3">
          <main
            className={cn(
              "no-scrollbar min-h-0 min-w-0 flex-1 overflow-y-auto rounded-[24px] bg-background text-foreground shadow-[0_8px_32px_rgba(0,0,0,0.22)]",
              isCompact ? "p-3 sm:p-4 lg:p-5" : "p-4 sm:p-6 lg:p-8",
            )}
          >
            <div className="mx-auto w-full max-w-[1600px] min-w-0">
              <PageTransition key={location.pathname}>
                {children ?? <Outlet />}
              </PageTransition>
            </div>
          </main>
        </div>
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
