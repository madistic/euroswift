"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { AlertTriangle, Loader2 } from "lucide-react";

interface BalanceRow {
  id: string;
  quantity: number;
  battery_product_id: string;
  battery_products: {
    model_number: string;
    sku: string;
    battery_type: string;
    ampere_capacity: number;
    battery_brands: { name: string } | { name: string }[] | null;
  } | null;
}

interface MovementRow {
  id: string;
  movement_type: string;
  quantity_delta: number;
  notes: string | null;
  created_at: string;
  battery_products: { model_number: string; sku: string } | null;
  profiles: { full_name: string } | null;
}

export function WarehouseClient({
  warehouseId,
  balances,
  movements,
}: {
  warehouseId: string;
  balances: BalanceRow[];
  movements: MovementRow[];
}) {
  const router = useRouter();
  const [productId, setProductId] = useState(
    balances[0]?.battery_product_id ?? ""
  );
  const [damageQty, setDamageQty] = useState("1");
  const [reason, setReason] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  async function handleRecordDamage(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    setSaving(true);

    try {
      const supabase = createClient();
      const { error } = await supabase.rpc("record_damaged_stock", {
        p_location_id: warehouseId,
        p_battery_product_id: productId,
        p_quantity: Number(damageQty),
        p_reason: reason.trim(),
      });

      if (error) {
        setMsg({ type: "err", text: error.message });
      } else {
        setMsg({ type: "ok", text: "Damaged stock recorded in ledger." });
        setReason("");
        setDamageQty("1");
        router.refresh();
      }
    } catch {
      setMsg({ type: "err", text: "Failed to record damaged stock." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#101F38]">
          Central Warehouse Management
        </h1>
        <p className="text-sm text-slate-500">
          Incoming stock is added via Purchase Receiving; damaged stock is
          logged explicitly with an audit reason.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-lg border border-slate-200 bg-white overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 font-bold text-sm text-[#101F38]">
            Warehouse Available Stock
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-600">
                <tr>
                  <th className="px-4 py-2.5">Battery</th>
                  <th className="px-4 py-2.5">Type / Ah</th>
                  <th className="px-4 py-2.5">SKU</th>
                  <th className="px-4 py-2.5 text-right">Available</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {balances.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-slate-500">
                      No stock in central warehouse yet. Receive a purchase order to add stock.
                    </td>
                  </tr>
                ) : (
                  balances.map((b) => {
                    const br = Array.isArray(b.battery_products?.battery_brands)
                      ? b.battery_products?.battery_brands[0]
                      : b.battery_products?.battery_brands;
                    return (
                      <tr key={b.id}>
                        <td className="px-4 py-2.5 font-medium text-[#101F38]">
                          {br?.name} {b.battery_products?.model_number}
                        </td>
                        <td className="px-4 py-2.5 text-xs">
                          {b.battery_products?.battery_type} &bull;{" "}
                          {b.battery_products?.ampere_capacity}Ah
                        </td>
                        <td className="px-4 py-2.5 font-mono text-xs">
                          {b.battery_products?.sku}
                        </td>
                        <td className="px-4 py-2.5 text-right font-bold text-[#101F38]">
                          {b.quantity}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Record Damaged Stock */}
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="h-5 w-5 text-[#F49A17]" />
            <h2 className="text-base font-bold text-[#101F38]">
              Record Damaged Battery
            </h2>
          </div>

          {msg && (
            <div
              className={`mb-3 rounded p-2.5 text-xs border ${
                msg.type === "ok"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                  : "bg-red-50 border-red-200 text-red-700"
              }`}
            >
              {msg.text}
            </div>
          )}

          <form onSubmit={handleRecordDamage} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Battery Product
              </label>
              <select
                required
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                {balances
                  .filter((b) => b.quantity > 0)
                  .map((b) => (
                    <option
                      key={b.battery_product_id}
                      value={b.battery_product_id}
                    >
                      {b.battery_products?.model_number} (Avail: {b.quantity})
                    </option>
                  ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Quantity
              </label>
              <input
                type="number"
                required
                min={1}
                value={damageQty}
                onChange={(e) => setDamageQty(e.target.value)}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Damage Reason *
              </label>
              <textarea
                rows={2}
                required
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Describe damage reason..."
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={saving || balances.every((b) => b.quantity === 0)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#101F38] px-4 py-2 text-sm font-semibold text-white hover:bg-[#192E52] disabled:opacity-50 cursor-pointer"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              Log Damaged Stock
            </button>
          </form>
        </div>
      </div>

      {/* Movement History */}
      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 font-bold text-sm text-[#101F38]">
          Warehouse Stock Movement Ledger
        </div>
        <div className="overflow-x-auto">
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
              {movements.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-slate-500">
                    No warehouse movements recorded yet.
                  </td>
                </tr>
              ) : (
                movements.map((m) => (
                  <tr key={m.id}>
                    <td className="px-4 py-2.5 text-xs text-slate-500">
                      {new Date(m.created_at).toLocaleString()}
                    </td>
                    <td className="px-4 py-2.5 text-xs font-semibold">
                      {m.movement_type}
                    </td>
                    <td className="px-4 py-2.5 text-xs">
                      {m.battery_products?.model_number} ({m.battery_products?.sku})
                    </td>
                    <td
                      className={`px-4 py-2.5 font-bold ${
                        m.quantity_delta > 0 ? "text-emerald-700" : "text-red-600"
                      }`}
                    >
                      {m.quantity_delta > 0 ? `+${m.quantity_delta}` : m.quantity_delta}
                    </td>
                    <td className="px-4 py-2.5 text-xs text-slate-600">
                      {m.notes || "—"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
