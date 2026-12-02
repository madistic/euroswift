import { requireStaff } from "@/lib/auth/permissions";
import { createClient } from "@/lib/supabase/server";
import { UsersClient } from "@/components/admin/UsersClient";
import type { Profile, Role } from "@/types/database";

export default async function AdminUsersPage() {
  await requireStaff(["admin"]);
  const supabase = await createClient();

  const [{ data: users }, { data: roles }] = await Promise.all([
    supabase
      .from("profiles")
      .select("*, roles(id, name, description)")
      .order("full_name"),
    supabase.from("roles").select("*").order("name"),
  ]);

  return (
    <UsersClient
      users={(users ?? []) as Profile[]}
      roles={(roles ?? []) as Role[]}
    />
  );
}
