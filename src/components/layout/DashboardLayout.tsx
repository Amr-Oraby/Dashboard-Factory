import { useState, type JSX, type ReactNode } from "react";
import { Outlet } from "react-router-dom";
import { CommandPalette } from "@/components/layout/CommandPalette";
import {
  Sidebar,
  useDefaultSidebarItems,
  type SidebarNavItem,
} from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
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

/** Responsive RTL/LTR dashboard shell combining Sidebar, Topbar, CommandPalette, and main Outlet content. */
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
  const defaultNavItems = useDefaultSidebarItems();
  const { config } = useTheme();

  const resolvedNavItems = navItems ?? defaultNavItems;
  const isCompact = config.density === "compact";

  return (
    <div
      data-density={config.density}
      className="flex min-h-screen bg-background text-foreground"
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
            "flex-1",
            isCompact ? "p-3 sm:p-4" : "p-4 sm:p-6"
          )}
        >
          {children ?? <Outlet />}
        </main>
      </div>

      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        items={resolvedNavItems}
      />
    </div>
  );
}
