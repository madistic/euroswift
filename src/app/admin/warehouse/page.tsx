import { requireStaff } from "@/lib/auth/permissions";
import { createClient } from "@/lib/supabase/server";
import { WarehouseClient } from "@/components/admin/WarehouseClient";

export default async function AdminWarehousePage() {
  await requireStaff(["admin", "warehouse_manager"]);
  const supabase = await createClient();

  const { data: warehouseLoc } = await supabase
    .from("inventory_locations")
    .select("id")
    .eq("location_type", "warehouse")
    .limit(1)
    .single();

  const warehouseId = warehouseLoc?.id ?? "";

  const [{ data: balances }, { data: movements }] = await Promise.all([
    supabase
      .from("inventory_balances")
      .select(
        "id, quantity, battery_product_id, battery_products(model_number, sku, battery_type, ampere_capacity, battery_brands(name))"
      )
      .eq("location_id", warehouseId),
    supabase
      .from("stock_movements")
      .select(
        "id, movement_type, quantity_delta, notes, created_at, battery_products(model_number, sku), profiles(full_name)"
      )
      .eq("location_id", warehouseId)
      .order("created_at", { ascending: false })
      .limit(50),
  ]);

  return (
    <WarehouseClient
      warehouseId={warehouseId}
      balances={(balances ?? []) as unknown as Parameters<typeof WarehouseClient>[0]["balances"]}
      movements={(movements ?? []) as unknown as Parameters<typeof WarehouseClient>[0]["movements"]}
    />
  );
}
