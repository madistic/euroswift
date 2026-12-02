import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/auth/permissions";
import { createClient } from "@/lib/supabase/server";
import { ArrowLeft } from "lucide-react";

export default async function AdminVehicleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireStaff();
  const { id } = await params;
  const supabase = await createClient();

  const { data: vehicle } = await supabase
    .from("service_vehicles")
    .select("*, profiles(id, full_name, phone)")
    .eq("id", id)
    .single();

  if (!vehicle) notFound();

  const [{ data: balances }, { data: movements }] = await Promise.all([
    supabase
      .from("inventory_balances")
      .select(
        "id, quantity, battery_products(model_number, sku, battery_type, ampere_capacity, battery_brands(name))"
      )
      .eq("location_id", vehicle.location_id),
    supabase
      .from("stock_movements")
      .select(
        "id, movement_type, quantity_delta, notes, created_at, battery_products(model_number, sku)"
      )
      .eq("location_id", vehicle.location_id)
      .order("created_at", { ascending: false })
      .limit(40),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/vehicles"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1479D1] hover:underline mb-2"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Vehicles
        </Link>
        <h1 className="text-2xl font-bold text-[#101F38]">
          {vehicle.vehicle_name} ({vehicle.registration_number})
        </h1>
        <p className="text-sm text-slate-500">
          {vehicle.emirate} &bull; Status: {vehicle.status} &bull; Technician:{" "}
          {vehicle.profiles?.full_name ?? "Unassigned"}
        </p>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 font-bold text-sm text-[#101F38]">
          Current Vehicle Stock
        </div>
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-600">
            <tr>
              <th className="px-4 py-2.5">Battery</th>
              <th className="px-4 py-2.5">Type / Ah</th>
              <th className="px-4 py-2.5">SKU</th>
              <th className="px-4 py-2.5 text-right">Quantity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {(balances ?? []).length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-slate-500">
                  No batteries currently loaded on this vehicle.
                </td>
              </tr>
            ) : (
              (balances ?? []).map((b: Record<string, unknown>) => {
                const prod = b.battery_products as Record<string, unknown> | null;
                const br = Array.isArray(prod?.battery_brands)
                  ? prod?.battery_brands[0]
                  : (prod?.battery_brands as { name?: string } | null);
                return (
                  <tr key={b.id as string}>
                    <td className="px-4 py-2.5 font-medium">
                      {br?.name} {String(prod?.model_number ?? "")}
                    </td>
                    <td className="px-4 py-2.5 text-xs">
                      {String(prod?.battery_type ?? "")} &bull;{" "}
                      {String(prod?.ampere_capacity ?? "")}Ah
                    </td>
                    <td className="px-4 py-2.5 font-mono text-xs">
                      {String(prod?.sku ?? "")}
                    </td>
                    <td className="px-4 py-2.5 text-right font-bold">
                      {String(b.quantity ?? 0)}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 font-bold text-sm text-[#101F38]">
          Vehicle Stock Movement History
        </div>
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-600">
            <tr>
              <th className="px-4 py-2.5">Date</th>
              <th className="px-4 py-2.5">Type</th>
              <th className="px-4 py-2.5">Product</th>
              <th className="px-4 py-2.5">Delta</th>
              <th className="px-4 py-2.5">Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {(movements ?? []).length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-slate-500">
                  No stock movements recorded for this vehicle yet.
                </td>
              </tr>
            ) : (
              (movements ?? []).map((m: Record<string, unknown>) => {
                const prod = m.battery_products as { model_number?: string } | null;
                const delta = Number(m.quantity_delta ?? 0);
                return (
                  <tr key={m.id as string}>
                    <td className="px-4 py-2.5 text-xs text-slate-500">
                      {new Date(m.created_at as string).toLocaleString()}
                    </td>
                    <td className="px-4 py-2.5 text-xs font-semibold">
                      {String(m.movement_type)}
                    </td>
                    <td className="px-4 py-2.5 text-xs">
                      {prod?.model_number}
                    </td>
                    <td
                      className={`px-4 py-2.5 font-bold ${
                        delta > 0 ? "text-emerald-700" : "text-red-600"
                      }`}
                    >
                      {delta > 0 ? `+${delta}` : delta}
                    </td>
                    <td className="px-4 py-2.5 text-xs text-slate-600">
                      {String(m.notes ?? "—")}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
