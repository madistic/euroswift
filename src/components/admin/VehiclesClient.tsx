"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Plus, Loader2, X, Truck } from "lucide-react";
import type { Profile, ServiceVehicle } from "@/types/database";

export function VehiclesClient({
  vehicles,
  technicians,
  canManage,
}: {
  vehicles: ServiceVehicle[];
  technicians: Pick<Profile, "id" | "full_name">[];
  canManage: boolean;
}) {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    vehicle_name: "",
    registration_number: "",
    assigned_technician_id: "",
    emirate: "Dubai",
    status: "Active",
    notes: "",
  });

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const supabase = createClient();
      const { data: loc, error: locErr } = await supabase
        .from("inventory_locations")
        .insert({
          location_type: "vehicle",
          name: `${form.vehicle_name.trim()} (${form.registration_number.trim()})`,
        })
        .select("id")
        .single();

      if (locErr || !loc) {
        setError(locErr?.message ?? "Failed to create vehicle inventory location.");
        setSaving(false);
        return;
      }

      const { error: vehErr } = await supabase.from("service_vehicles").insert({
        location_id: loc.id,
        vehicle_name: form.vehicle_name.trim(),
        registration_number: form.registration_number.trim(),
        assigned_technician_id: form.assigned_technician_id || null,
        emirate: form.emirate,
        status: form.status,
        notes: form.notes.trim() || null,
      });

      if (vehErr) {
        setError(vehErr.message);
      } else {
        setModalOpen(false);
        setForm({
          vehicle_name: "",
          registration_number: "",
          assigned_technician_id: "",
          emirate: "Dubai",
          status: "Active",
          notes: "",
        });
        router.refresh();
      }
    } catch {
      setError("Failed to add service vehicle.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#101F38]">
            Service Vehicles
          </h1>
          <p className="text-sm text-slate-500">
            Each service vehicle maintains its own inventory location and stock
            history.
          </p>
        </div>
        {canManage && (
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-md bg-[#101F38] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#192E52] cursor-pointer"
          >
            <Plus className="h-4 w-4 text-[#F49A17]" />
            Add Service Vehicle
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {vehicles.length === 0 ? (
          <div className="col-span-full rounded-lg border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            No service vehicles found.
          </div>
        ) : (
          vehicles.map((v) => (
            <div
              key={v.id}
              className="rounded-lg border border-slate-200 bg-white p-5 space-y-3"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#101F38] text-[#F49A17]">
                    <Truck className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="font-bold text-[#101F38]">
                      {v.vehicle_name}
                    </h2>
                    <div className="text-xs font-mono text-slate-500">
                      {v.registration_number}
                    </div>
                  </div>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    v.status === "Active"
                      ? "bg-emerald-100 text-emerald-800"
                      : v.status === "Under Maintenance"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {v.status}
                </span>
              </div>

              <div className="text-xs text-slate-600 space-y-1 pt-2 border-t border-slate-100">
                <div>
                  <strong>Location:</strong> {v.emirate}
                </div>
                <div>
                  <strong>Assigned Technician:</strong>{" "}
                  {v.profiles?.full_name || "Unassigned"}
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href={`/admin/vehicles/${v.id}`}
                  className="text-xs font-semibold text-[#1479D1] hover:underline"
                >
                  View Vehicle Stock &amp; History &rarr;
                </Link>
              </div>
            </div>
          ))
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-[#101F38]">
                Add Service Vehicle
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {error && (
              <div className="mb-3 rounded bg-red-50 border border-red-200 p-2.5 text-xs text-red-700">
                {error}
              </div>
            )}
            <form onSubmit={handleCreate} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Vehicle Name *
                </label>
                <input
                  required
                  value={form.vehicle_name}
                  onChange={(e) =>
                    setForm({ ...form, vehicle_name: e.target.value })
                  }
                  placeholder="e.g. Dubai Van 01"
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Registration Number *
                </label>
                <input
                  required
                  value={form.registration_number}
                  onChange={(e) =>
                    setForm({ ...form, registration_number: e.target.value })
                  }
                  placeholder="e.g. DXB-12345"
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Emirate *
                  </label>
                  <select
                    value={form.emirate}
                    onChange={(e) =>
                      setForm({ ...form, emirate: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
                  >
                    <option value="Dubai">Dubai</option>
                    <option value="Sharjah">Sharjah</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Under Maintenance">Under Maintenance</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Assigned Technician
                </label>
                <select
                  value={form.assigned_technician_id}
                  onChange={(e) =>
                    setForm({ ...form, assigned_technician_id: e.target.value })
                  }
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
              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-md bg-[#101F38] px-4 py-2 text-sm font-semibold text-white hover:bg-[#192E52] disabled:opacity-60 cursor-pointer"
                >
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                  Add Vehicle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
