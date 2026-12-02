import type { Metadata } from "next";
import { getAuthenticatedStaff } from "@/lib/auth/permissions";
import { AdminShell } from "@/components/admin/AdminShell";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const staff = await getAuthenticatedStaff();

  // /admin/login renders without the authenticated shell
  if (!staff) {
    return <>{children}</>;
  }

  let pendingOrdersCount = 0;
  try {
    const supabase = await createClient();
    const { count } = await supabase
      .from("service_orders")
      .select("id", { count: "exact", head: true })
      .eq("status", "Pending");
    pendingOrdersCount = count ?? 0;
  } catch {
    pendingOrdersCount = 0;
  }

  return (
    <AdminShell
      staffName={staff.profile.full_name}
      staffRole={staff.role}
      pendingOrdersCount={pendingOrdersCount}
    >
      {children}
    </AdminShell>
  );
}
