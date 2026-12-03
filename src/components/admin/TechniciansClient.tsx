"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  UserPlus,
  Search,
  Pencil,
  Trash2,
  Loader2,
  X,
  AlertCircle,
  Truck,
} from "lucide-react";

export interface TechnicianRow {
  id: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  is_active: boolean;
  created_at: string;
  vehicle: {
    id: string;
    vehicle_name: string;
    registration_number: string;
    emirate: string;
  } | null;
  active_orders_count: number;
}

export interface VehicleOption {
  id: string;
  vehicle_name: string;
  registration_number: string;
  emirate: string;
  assigned_technician_id: string | null;
}

export function TechniciansClient({
  technicians,
  vehicles,
}: {
  technicians: TechnicianRow[];
  vehicles: VehicleOption[];
}) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState<TechnicianRow | null>(null);
  const [deleting, setDeleting] = useState<TechnicianRow | null>(null);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [addForm, setAddForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    password: "",
    vehicle_id: "",
  });

  const [editForm, setEditForm] = useState({
    full_name: "",
    phone: "",
    is_active: true,
    vehicle_id: "",
    new_password: "",
  });

  const filtered = technicians.filter((t) => {
    const q = search.toLowerCase();
    return (
      !q ||
      t.full_name.toLowerCase().includes(q) ||
      (t.email ?? "").toLowerCase().includes(q) ||
      (t.phone ?? "").toLowerCase().includes(q) ||
      (t.vehicle?.vehicle_name ?? "").toLowerCase().includes(q)
    );
  });

  function openEdit(tech: TechnicianRow) {
    setEditing(tech);
    setEditForm({
      full_name: tech.full_name,
      phone: tech.phone ?? "",
      is_active: tech.is_active,
      vehicle_id: tech.vehicle?.id ?? "",
      new_password: "",
    });
    setError(null);
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/technicians", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(addForm),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to add technician.");
      } else {
        setAddOpen(false);
        setAddForm({
          full_name: "",
          email: "",
          phone: "",
          password: "",
          vehicle_id: "",
        });
        router.refresh();
      }
    } catch {
      setError("Network error while adding technician.");
    } finally {
      setSaving(false);
    }
  }

  async function handleEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/technicians/${editing.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: editForm.full_name,
          phone: editForm.phone,
          is_active: editForm.is_active,
          vehicle_id: editForm.vehicle_id || null,
          new_password: editForm.new_password || "",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to update technician.");
      } else {
        setEditing(null);
        router.refresh();
      }
    } catch {
      setError("Network error while updating technician.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleting) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/technicians/${deleting.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to delete technician.");
      } else {
        setDeleting(null);
        router.refresh();
      }
    } catch {
      setError("Network error while deleting technician.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#101F38]">
            Technicians Portal
          </h1>
          <p className="text-sm text-slate-500">
            Add, edit, assign vehicles, enable/disable, or delete technician
            accounts.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setError(null);
            setAddOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-md bg-[#101F38] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#192E52] cursor-pointer"
        >
          <UserPlus className="h-4 w-4 text-[#F49A17]" />
          Add Technician
        </button>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-lg border border-slate-200">
        <div className="relative max-w-md">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search technician name, email, phone, or vehicle..."
            className="w-full rounded-md border border-slate-300 pl-9 pr-3 py-2 text-sm"
          />
        </div>
      </div>

      {/* Technicians Table */}
      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-600">
            <tr>
              <th className="px-4 py-3">Technician</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Assigned Vehicle</th>
              <th className="px-4 py-3">Active Orders</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                  No technicians found. Click &ldquo;Add Technician&rdquo; to
                  create one.
                </td>
              </tr>
            ) : (
              filtered.map((tech) => (
                <tr key={tech.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-semibold text-[#101F38]">
                    {tech.full_name}
                  </td>
                  <td className="px-4 py-3 text-xs">
                    <div>{tech.email || "—"}</div>
                    <div className="text-slate-500">{tech.phone || "No phone"}</div>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    {tech.vehicle ? (
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#101F38]">
                        <Truck className="h-3.5 w-3.5 text-[#1479D1]" />
                        {tech.vehicle.vehicle_name} ({tech.vehicle.emirate})
                      </span>
                    ) : (
                      <span className="text-slate-400">Unassigned</span>
                    )}
                  </td>
                  <td className="px-4 py-3 font-semibold text-[#101F38]">
                    {tech.active_orders_count}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        tech.is_active
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {tech.is_active ? "Active" : "Disabled"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right space-x-3">
                    <button
                      type="button"
                      onClick={() => openEdit(tech)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1479D1] hover:underline cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Manage
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setError(null);
                        setDeleting(tech);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add Technician Modal */}
      {addOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-[#101F38]">
                Add Technician
              </h2>
              <button
                type="button"
                onClick={() => setAddOpen(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {error && (
              <div className="mb-3 flex items-start gap-2 rounded bg-red-50 border border-red-200 p-2.5 text-xs text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}
            <form onSubmit={handleAdd} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name *
                </label>
                <input
                  required
                  value={addForm.full_name}
                  onChange={(e) =>
                    setAddForm({ ...addForm, full_name: e.target.value })
                  }
                  placeholder="Technician full name"
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email *
                </label>
                <input
                  required
                  type="email"
                  value={addForm.email}
                  onChange={(e) =>
                    setAddForm({ ...addForm, email: e.target.value })
                  }
                  placeholder="tech@euroswift.ae"
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Phone Number
                </label>
                <input
                  value={addForm.phone}
                  onChange={(e) =>
                    setAddForm({ ...addForm, phone: e.target.value })
                  }
                  placeholder="+971 50 XXX XXXX"
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Initial Password (min 8 chars) *
                </label>
                <input
                  required
                  type="password"
                  minLength={8}
                  value={addForm.password}
                  onChange={(e) =>
                    setAddForm({ ...addForm, password: e.target.value })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Assign Service Vehicle (Optional)
                </label>
                <select
                  value={addForm.vehicle_id}
                  onChange={(e) =>
                    setAddForm({ ...addForm, vehicle_id: e.target.value })
                  }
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
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAddOpen(false)}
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
                  Add Technician
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Manage / Edit Technician Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-[#101F38]">
                Manage Technician
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {error && (
              <div className="mb-3 flex items-start gap-2 rounded bg-red-50 border border-red-200 p-2.5 text-xs text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}
            <form onSubmit={handleEdit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name *
                </label>
                <input
                  required
                  value={editForm.full_name}
                  onChange={(e) =>
                    setEditForm({ ...editForm, full_name: e.target.value })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Phone Number
                </label>
                <input
                  value={editForm.phone}
                  onChange={(e) =>
                    setEditForm({ ...editForm, phone: e.target.value })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Assigned Service Vehicle
                </label>
                <select
                  value={editForm.vehicle_id}
                  onChange={(e) =>
                    setEditForm({ ...editForm, vehicle_id: e.target.value })
                  }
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
                  Reset Password (Optional, min 8 chars)
                </label>
                <input
                  type="password"
                  minLength={8}
                  value={editForm.new_password}
                  onChange={(e) =>
                    setEditForm({ ...editForm, new_password: e.target.value })
                  }
                  placeholder="Leave blank to keep current password"
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <label className="flex items-center gap-2 text-sm text-slate-700 pt-1">
                <input
                  type="checkbox"
                  checked={editForm.is_active}
                  onChange={(e) =>
                    setEditForm({ ...editForm, is_active: e.target.checked })
                  }
                />
                <span>Account Active (can sign in &amp; receive orders)</span>
              </label>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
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
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl space-y-4">
            <h2 className="text-lg font-bold text-[#101F38]">
              Delete Technician?
            </h2>
            <p className="text-sm text-slate-600">
              Are you sure you want to permanently delete{" "}
              <strong>{deleting.full_name}</strong> ({deleting.email})? They
              will be unassigned from any service vehicles and open orders.
            </p>
            {error && (
              <div className="flex items-start gap-2 rounded bg-red-50 border border-red-200 p-2.5 text-xs text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleting(null)}
                className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleDelete}
                className="inline-flex items-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60 cursor-pointer"
              >
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                Delete Technician
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
