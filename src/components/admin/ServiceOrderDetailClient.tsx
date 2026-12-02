"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Loader2, BatteryCharging, RotateCcw } from "lucide-react";
import type { Profile, ServiceOrder, ServiceVehicle } from "@/types/database";

interface VehicleStockOption {
  battery_product_id: string;
  quantity: number;
  battery_products: {
    model_number: string;
    sku: string;
    selling_price: number;
    battery_brands: { name: string } | { name: string }[] | null;
  } | null;
}

interface InstallationRecord {
  id: string;
  quantity: number;
  unit_selling_price: number;
  total_battery_amount: number;
  installation_date: string;
  is_reversed: boolean;
  battery_products: { model_number: string; sku: string } | null;
  warranties: { warranty_number: string; end_date: string; status: string }[] | null;
}

export function ServiceOrderDetailClient({
  order,
  technicians,
  vehicles,
  vehicleStock,
  installation,
  isAdmin,
}: {
  order: ServiceOrder;
  technicians: Pick<Profile, "id" | "full_name">[];
  vehicles: Pick<ServiceVehicle, "id" | "vehicle_name" | "registration_number">[];
  vehicleStock: VehicleStockOption[];
  installation: InstallationRecord | null;
  isAdmin: boolean;
}) {
  const router = useRouter();
  const [status, setStatus] = useState(order.status);
  const [techId, setTechId] = useState(order.assigned_technician_id ?? "");
  const [vehicleId, setVehicleId] = useState(order.assigned_vehicle_id ?? "");
  const [serviceAmount, setServiceAmount] = useState(String(order.service_amount ?? 0));
  const [savingOrder, setSavingOrder] = useState(false);

  const [batteryProductId, setBatteryProductId] = useState(
    vehicleStock[0]?.battery_product_id ?? ""
  );
  const [installQty, setInstallQty] = useState("1");
  const [installNotes, setInstallNotes] = useState("");
  const [installing, setInstalling] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function handleSaveOrder(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    setSavingOrder(true);
    try {
      const supabase = createClient();
      const updatePayload: Record<string, unknown> = { status };
      if (isAdmin) {
        updatePayload.assigned_technician_id = techId || null;
        updatePayload.assigned_vehicle_id = vehicleId || null;
        updatePayload.service_amount = Number(serviceAmount || 0);
      }

      const { error } = await supabase
        .from("service_orders")
        .update(updatePayload)
        .eq("id", order.id);

      if (error) {
        setMsg({ type: "err", text: error.message });
      } else {
        if (status !== order.status) {
          await supabase.from("service_status_history").insert({
            service_order_id: order.id,
            previous_status: order.status,
            new_status: status,
          });
        }
        setMsg({ type: "ok", text: "Service order updated." });
        router.refresh();
      }
    } catch {
      setMsg({ type: "err", text: "Update failed." });
    } finally {
      setSavingOrder(false);
    }
  }

  async function handleInstallBattery(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    setInstalling(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.rpc("record_battery_installation", {
        p_service_order_id: order.id,
        p_battery_product_id: batteryProductId,
        p_quantity: Number(installQty),
        p_notes: installNotes.trim() || null,
      });

      if (error) {
        setMsg({ type: "err", text: error.message });
      } else {
        setMsg({
          type: "ok",
          text: "Battery installation recorded, vehicle stock deducted, and warranty generated.",
        });
        router.refresh();
      }
    } catch {
      setMsg({ type: "err", text: "Installation failed." });
    } finally {
      setInstalling(false);
    }
  }

  async function handleReverseInstallation() {
    if (!installation) return;
    setMsg(null);
    setInstalling(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.rpc("reverse_battery_installation", {
        p_installation_id: installation.id,
        p_reason: "Admin reversal",
      });
      if (error) setMsg({ type: "err", text: error.message });
      else {
        setMsg({ type: "ok", text: "Installation reversed and stock restored." });
        router.refresh();
      }
    } finally {
      setInstalling(false);
    }
  }

  return (
    <div className="space-y-6">
      {msg && (
        <div
          className={`rounded-md border p-3 text-sm ${
            msg.type === "ok"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          {msg.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Order & Assignment Form */}
        <form
          onSubmit={handleSaveOrder}
          className="rounded-lg border border-slate-200 bg-white p-6 space-y-4"
        >
          <h2 className="text-base font-bold text-[#101F38]">
            Order Dispatch &amp; Status
          </h2>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as ServiceOrder["status"])}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
            >
              {[
                "Pending",
                "Confirmed",
                "Assigned",
                "Dispatched",
                "In Progress",
                "Completed",
                "Cancelled",
              ].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {isAdmin && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Assigned Technician
                </label>
                <select
                  value={techId}
                  onChange={(e) => setTechId(e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
                >
                  <option value="">Unassigned</option>
                  {technicians.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.full_name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Assigned Service Vehicle
                </label>
                <select
                  value={vehicleId}
                  onChange={(e) => setVehicleId(e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
                >
                  <option value="">Unassigned</option>
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.vehicle_name} ({v.registration_number})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Service Fee Amount (AED)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min={0}
                  value={serviceAmount}
                  onChange={(e) => setServiceAmount(e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={savingOrder}
            className="inline-flex items-center gap-2 rounded-md bg-[#101F38] px-4 py-2 text-sm font-semibold text-white hover:bg-[#192E52] disabled:opacity-60 cursor-pointer"
          >
            {savingOrder && <Loader2 className="h-4 w-4 animate-spin" />}
            Save Order Changes
          </button>
        </form>

        {/* Battery Installation Workflow */}
        <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-2">
            <BatteryCharging className="h-5 w-5 text-[#F49A17]" />
            <h2 className="text-base font-bold text-[#101F38]">
              Battery Installation
            </h2>
          </div>

          {order.service_type !== "Battery Replacement" ? (
            <p className="text-sm text-slate-500">
              Battery stock deduction is disabled for non-battery services (
              {order.service_type}).
            </p>
          ) : installation && !installation.is_reversed ? (
            <div className="rounded-md border border-emerald-200 bg-emerald-50 p-4 space-y-2 text-sm">
              <div className="font-bold text-emerald-900">
                Battery Installed: {installation.battery_products?.model_number} (
                {installation.quantity} unit)
              </div>
              <div className="text-xs text-emerald-800">
                Total: AED {Number(installation.total_battery_amount).toFixed(2)}
              </div>
              {installation.warranties?.[0] && (
                <div className="text-xs font-mono text-emerald-900">
                  Warranty: {installation.warranties[0].warranty_number} (Ends:{" "}
                  {installation.warranties[0].end_date})
                </div>
              )}
              {isAdmin && (
                <button
                  type="button"
                  onClick={handleReverseInstallation}
                  disabled={installing}
                  className="mt-2 inline-flex items-center gap-1.5 rounded bg-white border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reverse Installation
                </button>
              )}
            </div>
          ) : !order.assigned_vehicle_id ? (
            <p className="text-sm text-amber-700">
              Assign a service vehicle to this order first to select from its
              loaded battery stock.
            </p>
          ) : (
            <form onSubmit={handleInstallBattery} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Battery from Assigned Vehicle Stock
                </label>
                <select
                  required
                  value={batteryProductId}
                  onChange={(e) => setBatteryProductId(e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
                >
                  {vehicleStock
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
                  Quantity
                </label>
                <input
                  type="number"
                  min={1}
                  required
                  value={installQty}
                  onChange={(e) => setInstallQty(e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Installation Notes
                </label>
                <input
                  type="text"
                  value={installNotes}
                  onChange={(e) => setInstallNotes(e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={
                  installing ||
                  vehicleStock.every((s) => s.quantity === 0) ||
                  order.status === "Cancelled"
                }
                className="inline-flex items-center gap-2 rounded-md bg-[#F49A17] px-4 py-2 text-sm font-bold text-[#101F38] hover:bg-[#D9820B] disabled:opacity-50 cursor-pointer"
              >
                {installing && <Loader2 className="h-4 w-4 animate-spin" />}
                Record Battery Installation
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
