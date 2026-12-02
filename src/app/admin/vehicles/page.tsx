import { requireStaff } from "@/lib/auth/permissions";
import { createClient } from "@/lib/supabase/server";
import { VehiclesClient } from "@/components/admin/VehiclesClient";
import type { Profile, ServiceVehicle } from "@/types/database";

export default async function AdminVehiclesPage() {
  const staff = await requireStaff();
  const supabase = await createClient();

  const [{ data: vehicles }, { data: techProfiles }] = await Promise.all([
    supabase
      .from("service_vehicles")
      .select("*, profiles(id, full_name, phone)")
      .order("vehicle_name"),
    staff.role !== "technician"
      ? supabase
          .from("profiles")
          .select("id, full_name, roles!inner(name)")
          .eq("roles.name", "technician")
          .eq("is_active", true)
      : Promise.resolve({ data: [] }),
  ]);

  return (
    <VehiclesClient
      vehicles={(vehicles ?? []) as ServiceVehicle[]}
      technicians={(techProfiles ?? []) as Pick<Profile, "id" | "full_name">[]}
      canManage={staff.role === "admin" || staff.role === "warehouse_manager"}
    />
  );
}
