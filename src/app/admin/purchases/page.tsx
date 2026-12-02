import { requireStaff } from "@/lib/auth/permissions";
import { createClient } from "@/lib/supabase/server";
import { PurchasesClient } from "@/components/admin/PurchasesClient";
import type { BatteryProduct } from "@/types/database";

export default async function AdminPurchasesPage() {
  const staff = await requireStaff(["admin", "warehouse_manager"]);
  const supabase = await createClient();

  const [{ data: purchases }, { data: suppliers }, { data: products }] =
    await Promise.all([
      supabase
        .from("purchases")
        .select("*, suppliers(name)")
        .order("created_at", { ascending: false })
        .limit(50),
      supabase.from("suppliers").select("id, name, contact_number").order("name"),
      supabase
        .from("battery_products")
        .select("*, battery_brands(name)")
        .eq("status", "active")
        .order("model_number"),
    ]);

  return (
    <PurchasesClient
      purchases={(purchases ?? []) as unknown as Parameters<typeof PurchasesClient>[0]["purchases"]}
      suppliers={suppliers ?? []}
      products={(products ?? []) as BatteryProduct[]}
      isAdmin={staff.role === "admin"}
    />
  );
}
