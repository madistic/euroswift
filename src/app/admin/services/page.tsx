import { requireStaff } from "@/lib/auth/permissions";
import { createClient } from "@/lib/supabase/server";
import {
  ServicesClient,
  type PublicEnquiryRow,
} from "@/components/admin/ServicesClient";
import type { ServiceComparison, ServiceOrder } from "@/types/database";

export default async function AdminServicesPage() {
  const staff = await requireStaff(["admin", "technician"]);
  const isAdmin = staff.role === "admin";
  const supabase = await createClient();

  const [{ data: orders }, { data: enquiries }, { data: comparisons }] =
    await Promise.all([
      supabase
        .from("service_orders")
        .select(
          "*, customers(customer_name, phone), assigned_technician:profiles!service_orders_assigned_technician_id_fkey(id, full_name), assigned_vehicle:service_vehicles(id, vehicle_name, registration_number)"
        )
        .order("created_at", { ascending: false })
        .limit(100),
      isAdmin
        ? supabase
            .from("public_enquiries")
            .select("*")
            .order("created_at", { ascending: false })
            .limit(50)
        : Promise.resolve({ data: [] }),
      isAdmin
        ? supabase
            .from("service_comparisons")
            .select("*")
            .order("display_order", { ascending: true })
        : Promise.resolve({ data: [] }),
    ]);

  return (
    <ServicesClient
      orders={(orders ?? []) as ServiceOrder[]}
      enquiries={(enquiries ?? []) as PublicEnquiryRow[]}
      comparisons={(comparisons ?? []) as ServiceComparison[]}
      isAdmin={isAdmin}
    />
  );
}
