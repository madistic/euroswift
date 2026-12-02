import { requireStaff } from "@/lib/auth/permissions";
import { createClient } from "@/lib/supabase/server";
import { TransfersClient } from "@/components/admin/TransfersClient";

export default async function AdminTransfersPage() {
  await requireStaff(["admin", "warehouse_manager"]);
  const supabase = await createClient();

  const { data: warehouseLoc } = await supabase
    .from("inventory_locations")
    .select("id")
    .eq("location_type", "warehouse")
    .limit(1)
    .single();

  const warehouseId = warehouseLoc?.id ?? "";

  const [{ data: warehouseStock }, { data: vehicles }, { data: transfers }] =
    await Promise.all([
      supabase
        .from("inventory_balances")
        .select(
          "battery_product_id, quantity, battery_products(model_number, sku, battery_brands(name))"
        )
        .eq("location_id", warehouseId),
      supabase
        .from("service_vehicles")
        .select("id, vehicle_name, registration_number, emirate")
        .eq("status", "Active")
        .order("vehicle_name"),
      supabase
        .from("stock_transfers")
        .select(
          "id, transfer_number, quantity, transfer_date, notes, service_vehicles(vehicle_name), battery_products(model_number, sku)"
        )
        .order("transfer_date", { ascending: false })
        .limit(50),
    ]);

  return (
    <TransfersClient
      warehouseStock={(warehouseStock ?? []) as unknown as Parameters<typeof TransfersClient>[0]["warehouseStock"]}
      vehicles={vehicles ?? []}
      transfers={(transfers ?? []) as unknown as Parameters<typeof TransfersClient>[0]["transfers"]}
    />
  );
}
