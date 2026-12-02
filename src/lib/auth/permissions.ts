import { createClient } from "@/lib/supabase/server";
import type { Profile, UserRole } from "@/types/database";
import { redirect } from "next/navigation";

export interface AuthenticatedStaff {
  userId: string;
  email: string;
  profile: Profile;
  role: UserRole;
}

export async function getAuthenticatedStaff(): Promise<AuthenticatedStaff | null> {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return null;
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("*, roles(id, name, description)")
      .eq("id", user.id)
      .single();

    if (profileError || !profile || !profile.is_active) {
      return null;
    }

    const roleObj = Array.isArray(profile.roles)
      ? profile.roles[0]
      : profile.roles;
    const roleName = roleObj?.name as UserRole | undefined;

    if (!roleName) {
      return null;
    }

    return {
      userId: user.id,
      email: user.email ?? "",
      profile: profile as Profile,
      role: roleName,
    };
  } catch {
    return null;
  }
}

export async function requireStaff(
  allowedRoles?: UserRole[]
): Promise<AuthenticatedStaff> {
  const staff = await getAuthenticatedStaff();

  if (!staff) {
    redirect("/admin/login");
  }

  if (allowedRoles && !allowedRoles.includes(staff.role)) {
    redirect("/admin/dashboard?error=unauthorized");
  }

  return staff;
}

export function canAccessRoute(role: UserRole, path: string): boolean {
  if (role === "admin") return true;

  const warehouseAllowed = [
    "/admin/dashboard",
    "/admin/inventory",
    "/admin/warehouse",
    "/admin/vehicles",
    "/admin/transfers",
    "/admin/purchases",
    "/admin/reports",
  ];

  const technicianAllowed = [
    "/admin/dashboard",
    "/admin/vehicles",
    "/admin/services",
  ];

  if (role === "warehouse_manager") {
    return warehouseAllowed.some((prefix) => path.startsWith(prefix));
  }

  if (role === "technician") {
    return technicianAllowed.some((prefix) => path.startsWith(prefix));
  }

  return false;
}
