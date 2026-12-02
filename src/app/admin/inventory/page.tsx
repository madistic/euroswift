import { requireStaff } from "@/lib/auth/permissions";
import { createClient } from "@/lib/supabase/server";
import { InventoryClient } from "@/components/admin/InventoryClient";
import type { BatteryBrand, BatteryProduct } from "@/types/database";

export default async function AdminInventoryPage() {
  const staff = await requireStaff(["admin", "warehouse_manager"]);
  const supabase = await createClient();

  const [{ data: products }, { data: brands }, { data: balances }] =
    await Promise.all([
      supabase
        .from("battery_products")
        .select("*, battery_brands(id, name)")
        .order("created_at", { ascending: false }),
      supabase
        .from("battery_brands")
        .select("*")
        .eq("is_active", true)
        .order("name"),
      supabase
        .from("inventory_balances")
        .select(
          "battery_product_id, quantity, inventory_locations(name, location_type)"
        ),
    ]);

  return (
    <InventoryClient
      products={(products ?? []) as BatteryProduct[]}
      brands={(brands ?? []) as BatteryBrand[]}
      balances={balances ?? []}
      canManagePrices={staff.role === "admin"}
    />
  );
}
