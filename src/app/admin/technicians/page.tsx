import { requireStaff } from "@/lib/auth/permissions";
import { createClient } from "@/lib/supabase/server";
import {
  TechniciansClient,
  type TechnicianRow,
  type VehicleOption,
} from "@/components/admin/TechniciansClient";

export default async function AdminTechniciansPage() {
  await requireStaff(["admin"]);
  const supabase = await createClient();

  const [{ data: profiles }, { data: vehicles }, { data: activeOrders }] =
    await Promise.all([
      supabase
        .from("profiles")
        .select("id, full_name, email, phone, is_active, created_at, roles!inner(name)")
        .eq("roles.name", "technician")
        .order("full_name"),
      supabase
        .from("service_vehicles")
        .select("id, vehicle_name, registration_number, emirate, assigned_technician_id")
        .order("vehicle_name"),
      supabase
        .from("service_orders")
        .select("assigned_technician_id, status")
        .in("status", ["Confirmed", "Assigned", "Dispatched", "In Progress"]),
    ]);

  const vehicleList = (vehicles ?? []) as VehicleOption[];

  const rows: TechnicianRow[] = (profiles ?? []).map((p) => {
    const assignedVeh =
      vehicleList.find((v) => v.assigned_technician_id === p.id) ?? null;
    const orderCount = (activeOrders ?? []).filter(
      (o) => o.assigned_technician_id === p.id
    ).length;

    return {
      id: p.id,
      full_name: p.full_name,
      email: p.email,
      phone: p.phone,
      is_active: p.is_active,
      created_at: p.created_at,
      vehicle: assignedVeh
        ? {
            id: assignedVeh.id,
            vehicle_name: assignedVeh.vehicle_name,
            registration_number: assignedVeh.registration_number,
            emirate: assignedVeh.emirate,
          }
        : null,
      active_orders_count: orderCount,
    };
  });

  return <TechniciansClient technicians={rows} vehicles={vehicleList} />;
}
