import { requireStaff } from "@/lib/auth/permissions";
import { createClient } from "@/lib/supabase/server";
import { ReportsClient, type ReportRow } from "@/components/admin/ReportsClient";

export default async function AdminReportsPage() {
  const staff = await requireStaff(["admin", "warehouse_manager"]);
  const isAdmin = staff.role === "admin";
  const supabase = await createClient();

  const [{ data: balances }, { data: installations }, { data: orders }, { data: purchases }] =
    await Promise.all([
      supabase
        .from("inventory_balances")
        .select(
          "quantity, inventory_locations(name, location_type), battery_products(model_number, sku, battery_type, ampere_capacity, battery_brands(name))"
        ),
      isAdmin
        ? supabase
            .from("battery_installations")
            .select(
              "installation_date, quantity, total_battery_amount, battery_products(model_number, battery_type, battery_brands(name))"
            )
            .eq("is_reversed", false)
            .order("installation_date", { ascending: false })
        : Promise.resolve({ data: [] }),
      isAdmin
        ? supabase
            .from("service_orders")
            .select("order_number, service_type, emirate, status, service_amount, created_at")
            .order("created_at", { ascending: false })
        : Promise.resolve({ data: [] }),
      isAdmin
        ? supabase
            .from("purchases")
            .select("purchase_reference, purchase_date, total_amount, receive_status, suppliers(name)")
            .order("purchase_date", { ascending: false })
        : Promise.resolve({ data: [] }),
    ]);

  const inventoryRows: ReportRow[] = (balances ?? []).map((b: Record<string, unknown>) => {
    const loc = Array.isArray(b.inventory_locations)
      ? b.inventory_locations[0]
      : (b.inventory_locations as Record<string, unknown> | null);
    const prod = Array.isArray(b.battery_products)
      ? b.battery_products[0]
      : (b.battery_products as Record<string, unknown> | null);
    const br = Array.isArray(prod?.battery_brands)
      ? prod?.battery_brands[0]
      : (prod?.battery_brands as { name?: string } | null);
    return {
      Location: String(loc?.name ?? ""),
      Brand: String(br?.name ?? ""),
      Model: String(prod?.model_number ?? ""),
      SKU: String(prod?.sku ?? ""),
      Type: String(prod?.battery_type ?? ""),
      Quantity: Number(b.quantity ?? 0),
    };
  });

  const salesRows: ReportRow[] = (installations ?? []).map((i: Record<string, unknown>) => {
    const prod = i.battery_products as Record<string, unknown> | null;
    const br = Array.isArray(prod?.battery_brands)
      ? prod?.battery_brands[0]
      : (prod?.battery_brands as { name?: string } | null);
    return {
      Date: String(i.installation_date).slice(0, 10),
      Brand: String(br?.name ?? ""),
      Model: String(prod?.model_number ?? ""),
      Type: String(prod?.battery_type ?? ""),
      Qty: Number(i.quantity ?? 0),
      "Amount (AED)": Number(i.total_battery_amount ?? 0).toFixed(2),
    };
  });

  const operationalRows: ReportRow[] = (orders ?? []).map((o: Record<string, unknown>) => ({
    "Order #": String(o.order_number),
    Date: String(o.created_at).slice(0, 10),
    Service: String(o.service_type),
    Emirate: String(o.emirate),
    Status: String(o.status),
    "Service Fee (AED)": Number(o.service_amount ?? 0).toFixed(2),
  }));

  const purchaseRows: ReportRow[] = (purchases ?? []).map((p: Record<string, unknown>) => {
    const sup = p.suppliers as { name?: string } | null;
    return {
      Reference: String(p.purchase_reference),
      Date: String(p.purchase_date),
      Supplier: String(sup?.name ?? ""),
      Status: String(p.receive_status),
      "Total (AED)": Number(p.total_amount ?? 0).toFixed(2),
    };
  });

  return (
    <ReportsClient
      inventoryRows={inventoryRows}
      salesRows={salesRows}
      operationalRows={operationalRows}
      purchaseRows={purchaseRows}
      isAdmin={isAdmin}
    />
  );
}
