"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  BatteryCharging,
  Warehouse,
  Truck,
  ArrowLeftRight,
  Wrench,
  Users,
  ShoppingCart,
  BarChart3,
  UserCog,
  HardHat,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { UserRole } from "@/types/database";

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: UserRole[];
}

const ADMIN_NAV: NavItem[] = [
  {
    href: "/admin/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    roles: ["admin", "warehouse_manager", "technician"],
  },
  {
    href: "/admin/services",
    label: "Service Orders",
    icon: Wrench,
    roles: ["admin", "technician"],
  },
  {
    href: "/admin/inventory",
    label: "Battery Inventory",
    icon: BatteryCharging,
    roles: ["admin", "warehouse_manager"],
  },
  {
    href: "/admin/warehouse",
    label: "Warehouse",
    icon: Warehouse,
    roles: ["admin", "warehouse_manager"],
  },
  {
    href: "/admin/vehicles",
    label: "Service Vehicles",
    icon: Truck,
    roles: ["admin", "warehouse_manager", "technician"],
  },
  {
    href: "/admin/transfers",
    label: "Stock Transfers",
    icon: ArrowLeftRight,
    roles: ["admin", "warehouse_manager"],
  },
  {
    href: "/admin/purchases",
    label: "Purchases",
    icon: ShoppingCart,
    roles: ["admin", "warehouse_manager"],
  },
  {
    href: "/admin/customers",
    label: "Customers",
    icon: Users,
    roles: ["admin"],
  },
  {
    href: "/admin/reports",
    label: "Reports",
    icon: BarChart3,
    roles: ["admin", "warehouse_manager"],
  },
  {
    href: "/admin/users",
    label: "User Management",
    icon: UserCog,
    roles: ["admin"],
  },
  {
    href: "/admin/technicians",
    label: "Technicians",
    icon: HardHat,
    roles: ["admin"],
  },
  {
    href: "/admin/settings",
    label: "Settings",
    icon: Settings,
    roles: ["admin"],
  },
];

export function AdminShell({
  children,
  staffName,
  staffRole,
  pendingOrdersCount = 0,
}: {
  children: React.ReactNode;
  staffName: string;
  staffRole: UserRole;
  pendingOrdersCount?: number;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const visibleNav = ADMIN_NAV.filter((item) => item.roles.includes(staffRole));

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  const roleLabel =
    staffRole === "admin"
      ? "Administrator"
      : staffRole === "warehouse_manager"
        ? "Warehouse Manager"
        : "Technician";

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#101F38] text-slate-200 flex flex-col transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5 border-b border-white/10">
          <Link href="/admin/dashboard" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-[#1479D1] text-white font-bold text-sm">
              ES
            </div>
            <div>
              <span className="block text-sm font-bold text-white">EUROSWIFT</span>
              <span className="block text-[10px] uppercase tracking-wider text-[#F49A17]">
                Admin Panel
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-slate-300 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {visibleNav.map((item) => {
            const Icon = item.icon;
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#1479D1] text-white"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4 text-[#F49A17]" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden rounded-md p-2 text-slate-600 hover:bg-slate-100"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-sm font-semibold text-[#101F38] hidden sm:inline">
              EUROSWIFT Business Management
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/admin/services?status=Pending"
              className="relative rounded-md p-2 text-slate-600 hover:bg-slate-100"
              title="Pending Service Orders"
            >
              <Bell className="h-5 w-5" />
              {pendingOrdersCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#F49A17] px-1 text-[10px] font-bold text-[#101F38]">
                  {pendingOrdersCount}
                </span>
              )}
            </Link>

            <div className="text-right border-l border-slate-200 pl-4">
              <div className="text-sm font-semibold text-[#101F38]">
                {staffName}
              </div>
              <div className="text-xs text-[#1479D1] font-medium">
                {roleLabel}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
