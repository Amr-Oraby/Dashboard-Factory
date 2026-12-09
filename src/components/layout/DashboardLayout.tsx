import { useState, type JSX, type ReactNode } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar, type SidebarNavItem } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";

export interface DashboardLayoutProps {
  navItems?: SidebarNavItem[];
  brandTitle?: string;
  brandIcon?: ReactNode;
  topbarTitle?: string;
  topbarActions?: ReactNode;
  children?: ReactNode;
}

/** Responsive RTL/LTR dashboard shell combining Sidebar, Topbar, and main Outlet content. */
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

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Sidebar
        items={navItems}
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
          title={topbarTitle}
          actions={topbarActions}
        />
        <main className="flex-1 p-4 sm:p-6">{children ?? <Outlet />}</main>
      </div>
    </div>
  );
}
