"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ArrowLeftRight, Loader2 } from "lucide-react";

interface WarehouseStockItem {
  battery_product_id: string;
  quantity: number;
  battery_products: {
    model_number: string;
    sku: string;
    battery_brands: { name: string } | { name: string }[] | null;
  } | null;
}

interface VehicleItem {
  id: string;
  vehicle_name: string;
  registration_number: string;
  emirate: string;
}

interface TransferRecord {
  id: string;
  transfer_number: string;
  quantity: number;
  transfer_date: string;
  notes: string | null;
  service_vehicles: { vehicle_name: string } | null;
  battery_products: { model_number: string; sku: string } | null;
  profiles: { full_name: string } | null;
}

export function TransfersClient({
  warehouseStock,
  vehicles,
  transfers,
}: {
  warehouseStock: WarehouseStockItem[];
  vehicles: VehicleItem[];
  transfers: TransferRecord[];
}) {
  const router = useRouter();
  const [vehicleId, setVehicleId] = useState(vehicles[0]?.id ?? "");
  const [productId, setProductId] = useState(
    warehouseStock[0]?.battery_product_id ?? ""
  );
  const [quantity, setQuantity] = useState("1");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  async function handleTransfer(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);
    setSubmitting(true);

    try {
      const supabase = createClient();
      const { error } = await supabase.rpc("transfer_warehouse_to_vehicle", {
        p_vehicle_id: vehicleId,
        p_battery_product_id: productId,
        p_quantity: Number(quantity),
        p_notes: notes.trim() || null,
      });

      if (error) {
        setFeedback({ type: "err", text: error.message });
      } else {
        setFeedback({
          type: "ok",
          text: "Atomic stock transfer completed and recorded.",
        });
        setNotes("");
        setQuantity("1");
        router.refresh();
      }
    } catch {
      setFeedback({ type: "err", text: "Transfer failed." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#101F38]">
          Stock Transfers (Warehouse &rarr; Vehicle)
        </h1>
        <p className="text-sm text-slate-500">
          Atomic PostgreSQL transactions prevent negative stock or duplicate
          deductions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 mb-4">
            <ArrowLeftRight className="h-5 w-5 text-[#1479D1]" />
            <h2 className="text-base font-bold text-[#101F38]">
              New Stock Transfer
            </h2>
          </div>

          {feedback && (
            <div
              className={`mb-3 rounded p-2.5 text-xs border ${
                feedback.type === "ok"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                  : "bg-red-50 border-red-200 text-red-700"
              }`}
            >
              {feedback.text}
            </div>
          )}

          <form onSubmit={handleTransfer} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Destination Service Vehicle *
              </label>
              <select
                required
                value={vehicleId}
                onChange={(e) => setVehicleId(e.target.value)}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                {vehicles.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.vehicle_name} ({v.emirate})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Battery Product (Warehouse Stock) *
              </label>
              <select
                required
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                {warehouseStock
                  .filter((s) => s.quantity > 0)
                  .map((s) => {
                    const br = Array.isArray(s.battery_products?.battery_brands)
                      ? s.battery_products?.battery_brands[0]
                      : s.battery_products?.battery_brands;
                    return (
                      <option
                        key={s.battery_product_id}
                        value={s.battery_product_id}
                      >
                        {br?.name} {s.battery_products?.model_number} (Avail:{" "}
                        {s.quantity})
                      </option>
                    );
                  })}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Quantity *
              </label>
              <input
                type="number"
                required
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Notes
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Optional transfer notes..."
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={
                submitting ||
                vehicles.length === 0 ||
                warehouseStock.every((s) => s.quantity === 0)
              }
              className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#101F38] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#192E52] disabled:opacity-50 cursor-pointer"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              Execute Transfer
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 rounded-lg border border-slate-200 bg-white overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 font-bold text-sm text-[#101F38]">
            Transfer Audit History
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-600">
                <tr>
                  <th className="px-4 py-2.5">Transfer #</th>
                  <th className="px-4 py-2.5">Destination</th>
                  <th className="px-4 py-2.5">Battery</th>
                  <th className="px-4 py-2.5">Qty</th>
                  <th className="px-4 py-2.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {transfers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-8 text-center text-slate-500"
                    >
                      No stock transfers recorded yet.
                    </td>
                  </tr>
                ) : (
                  transfers.map((t) => (
                    <tr key={t.id}>
                      <td className="px-4 py-2.5 font-mono text-xs font-semibold">
                        {t.transfer_number}
                      </td>
                      <td className="px-4 py-2.5 text-xs">
                        {t.service_vehicles?.vehicle_name}
                      </td>
                      <td className="px-4 py-2.5 text-xs">
                        {t.battery_products?.model_number} ({t.battery_products?.sku})
                      </td>
                      <td className="px-4 py-2.5 font-bold text-[#101F38]">
                        {t.quantity}
                      </td>
                      <td className="px-4 py-2.5 text-xs text-slate-500">
                        {new Date(t.transfer_date).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
