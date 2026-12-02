"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Search, Plus, X, Loader2, Inbox, Images } from "lucide-react";
import type { ServiceComparison, ServiceOrder } from "@/types/database";
import { ServiceComparisonsManager } from "@/components/admin/ServiceComparisonsManager";

const STATUS_BADGE: Record<string, string> = {
  Pending: "bg-amber-100 text-amber-800",
  Confirmed: "bg-sky-100 text-sky-800",
  Assigned: "bg-indigo-100 text-indigo-800",
  Dispatched: "bg-blue-100 text-blue-800",
  "In Progress": "bg-purple-100 text-purple-800",
  Completed: "bg-emerald-100 text-emerald-800",
  Cancelled: "bg-red-100 text-red-700",
};

export interface PublicEnquiryRow {
  id: string;
  enquiry_type: "contact" | "battery_enquiry";
  customer_name: string;
  phone: string;
  email: string | null;
  vehicle_make: string | null;
  vehicle_model: string | null;
  vehicle_year: number | null;
  current_battery_type: string | null;
  message: string;
  status: "New" | "Reviewed" | "Resolved";
  created_at: string;
}

export function ServicesClient({
  orders,
  enquiries = [],
  comparisons = [],
  isAdmin = false,
}: {
  orders: ServiceOrder[];
  enquiries?: PublicEnquiryRow[];
  comparisons?: ServiceComparison[];
  isAdmin?: boolean;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<"orders" | "enquiries" | "comparisons">("orders");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [emirateFilter, setEmirateFilter] = useState("");
  const [serviceFilter, setServiceFilter] = useState("");

  const [createOpen, setCreateOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [createErr, setCreateErr] = useState<string | null>(null);
  const [form, setForm] = useState({
    customer_name: "",
    phone: "",
    service_type: "Battery Replacement",
    emirate: "Dubai",
    area: "",
    address: "",
    vehicle_make: "",
    vehicle_model: "",
    vehicle_year: String(new Date().getFullYear()),
    additional_details: "",
  });

  const filtered = orders.filter((o) => {
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      o.order_number.toLowerCase().includes(q) ||
      (o.customers?.customer_name ?? "").toLowerCase().includes(q) ||
      (o.customers?.phone ?? "").toLowerCase().includes(q) ||
      (o.area ?? "").toLowerCase().includes(q);
    const matchStatus = !statusFilter || o.status === statusFilter;
    const matchEmirate = !emirateFilter || o.emirate === emirateFilter;
    const matchService = !serviceFilter || o.service_type === serviceFilter;
    return matchSearch && matchStatus && matchEmirate && matchService;
  });

  async function handleCreateOrder(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    setCreateErr(null);

    try {
      const supabase = createClient();
      const { error } = await supabase.rpc("submit_public_assistance_request", {
        p_customer_name: form.customer_name,
        p_phone: form.phone,
        p_whatsapp: "",
        p_service_type: form.service_type,
        p_emirate: form.emirate,
        p_area: form.area,
        p_address: form.address,
        p_google_maps_link: "",
        p_vehicle_make: form.vehicle_make,
        p_vehicle_model: form.vehicle_model,
        p_vehicle_year: Number(form.vehicle_year),
        p_additional_details: form.additional_details,
        p_preferred_contact_method: "Phone Call",
      });

      if (error) {
        setCreateErr(error.message);
      } else {
        setCreateOpen(false);
        setForm({
          customer_name: "",
          phone: "",
          service_type: "Battery Replacement",
          emirate: "Dubai",
          area: "",
          address: "",
          vehicle_make: "",
          vehicle_model: "",
          vehicle_year: String(new Date().getFullYear()),
          additional_details: "",
        });
        router.refresh();
      }
    } catch {
      setCreateErr("Failed to create service order.");
    } finally {
      setCreating(false);
    }
  }

  async function updateEnquiryStatus(id: string, nextStatus: string) {
    const supabase = createClient();
    await supabase
      .from("public_enquiries")
      .update({ status: nextStatus })
      .eq("id", id);
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#101F38]">
            Service Orders Management
          </h1>
          <p className="text-sm text-slate-500">
            Assign technicians and vehicles, update statuses, and record battery
            installations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isAdmin && (
            <>
              <button
                type="button"
                onClick={() =>
                  setTab(tab === "comparisons" ? "orders" : "comparisons")
                }
                className={`inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 text-sm font-semibold cursor-pointer ${
                  tab === "comparisons"
                    ? "border-[#0B2046] bg-[#0B2046] text-white"
                    : "border-slate-300 bg-white text-[#101F38] hover:bg-slate-50"
                }`}
              >
                <Images className="h-4 w-4 text-[#FF8000]" />
                Before &amp; After Media
              </button>
              <button
                type="button"
                onClick={() =>
                  setTab(tab === "enquiries" ? "orders" : "enquiries")
                }
                className={`inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 text-sm font-semibold cursor-pointer ${
                  tab === "enquiries"
                    ? "border-[#0B2046] bg-[#0B2046] text-white"
                    : "border-slate-300 bg-white text-[#101F38] hover:bg-slate-50"
                }`}
              >
                <Inbox className="h-4 w-4 text-[#1479D1]" />
                {`Public Enquiries (${enquiries.filter((e) => e.status === "New").length})`}
              </button>
              <button
                type="button"
                onClick={() => setCreateOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#101F38] px-4 py-2 text-sm font-semibold text-white hover:bg-[#192E52] cursor-pointer"
              >
                <Plus className="h-4 w-4 text-[#F49A17]" />
                Create Service Order
              </button>
            </>
          )}
        </div>
      </div>

      {tab === "comparisons" && isAdmin ? (
        <ServiceComparisonsManager initialComparisons={comparisons} />
      ) : tab === "enquiries" && isAdmin ? (
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-600">
              <tr>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Details</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {enquiries.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                    No public enquiries submitted yet.
                  </td>
                </tr>
              ) : (
                enquiries.map((eq) => (
                  <tr key={eq.id}>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {new Date(eq.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-xs font-semibold uppercase">
                      {eq.enquiry_type.replace("_", " ")}
                    </td>
                    <td className="px-4 py-3 text-xs">
                      <div className="font-semibold text-[#101F38]">
                        {eq.customer_name}
                      </div>
                      <div>{eq.phone}</div>
                      {eq.email && <div className="text-slate-500">{eq.email}</div>}
                    </td>
                    <td className="px-4 py-3 text-xs max-w-md">
                      {eq.vehicle_make && (
                        <div className="font-medium text-[#101F38]">
                          {eq.vehicle_make} {eq.vehicle_model} ({eq.vehicle_year})
                          {eq.current_battery_type ? ` · ${eq.current_battery_type}` : ""}
                        </div>
                      )}
                      <div className="text-slate-600">{eq.message}</div>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={eq.status}
                        onChange={(e) =>
                          updateEnquiryStatus(eq.id, e.target.value)
                        }
                        className="rounded border border-slate-300 px-2 py-1 text-xs bg-white"
                      >
                        <option value="New">New</option>
                        <option value="Reviewed">Reviewed</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-white p-4 rounded-lg border border-slate-200">
            <div className="relative">
              <Search className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Order #, customer, phone, area..."
                className="w-full rounded-md border border-slate-300 pl-9 pr-3 py-2 text-sm"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
            >
              <option value="">All Statuses</option>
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
            <select
              value={emirateFilter}
              onChange={(e) => setEmirateFilter(e.target.value)}
              className="rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
            >
              <option value="">All Emirates</option>
              <option value="Dubai">Dubai</option>
              <option value="Sharjah">Sharjah</option>
            </select>
            <select
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
              className="rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
            >
              <option value="">All Service Types</option>
              {[
                "Battery Replacement",
                "Tyre Change",
                "Jump Start Assistance",
                "Emergency Fuel Delivery",
                "Locked Car Access Support",
              ].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-600">
                <tr>
                  <th className="px-4 py-3">Order #</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Service</th>
                  <th className="px-4 py-3">Location</th>
                  <th className="px-4 py-3">Assigned</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                      No service orders match your filters.
                    </td>
                  </tr>
                ) : (
                  filtered.map((o) => (
                    <tr key={o.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 font-mono text-xs font-semibold text-[#101F38]">
                        {o.order_number}
                        <div className="text-[11px] font-sans font-normal text-slate-400">
                          {new Date(o.created_at).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-medium text-[#101F38]">
                          {o.customers?.customer_name}
                        </div>
                        <div className="text-xs text-slate-500">
                          {o.customers?.phone}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs font-medium">
                        {o.service_type}
                      </td>
                      <td className="px-4 py-3 text-xs">
                        <div className="font-medium">{o.emirate}</div>
                        <div className="text-slate-500">{o.area || "—"}</div>
                      </td>
                      <td className="px-4 py-3 text-xs">
                        <div>
                          {o.assigned_technician?.full_name || "Unassigned"}
                        </div>
                        <div className="text-slate-500">
                          {o.assigned_vehicle?.vehicle_name || ""}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            STATUS_BADGE[o.status] ??
                            "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {o.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Link
                          href={`/admin/services/${o.id}`}
                          className="text-xs font-semibold text-[#1479D1] hover:underline"
                        >
                          Manage
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Create Service Order Modal */}
      {createOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-[#101F38]">
                Create Service Order
              </h2>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {createErr && (
              <div className="mb-3 rounded bg-red-50 border border-red-200 p-2.5 text-xs text-red-700">
                {createErr}
              </div>
            )}
            <form onSubmit={handleCreateOrder} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  placeholder="Customer Name *"
                  value={form.customer_name}
                  onChange={(e) =>
                    setForm({ ...form, customer_name: e.target.value })
                  }
                  className="rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  required
                  placeholder="Phone Number *"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={form.service_type}
                  onChange={(e) =>
                    setForm({ ...form, service_type: e.target.value })
                  }
                  className="rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
                >
                  {[
                    "Battery Replacement",
                    "Tyre Change",
                    "Jump Start Assistance",
                    "Emergency Fuel Delivery",
                    "Locked Car Access Support",
                  ].map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <select
                  value={form.emirate}
                  onChange={(e) =>
                    setForm({ ...form, emirate: e.target.value })
                  }
                  className="rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
                >
                  <option value="Dubai">Dubai</option>
                  <option value="Sharjah">Sharjah</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  placeholder="Area *"
                  value={form.area}
                  onChange={(e) => setForm({ ...form, area: e.target.value })}
                  className="rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  required
                  placeholder="Address *"
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                  className="rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <input
                  required
                  placeholder="Vehicle Make *"
                  value={form.vehicle_make}
                  onChange={(e) =>
                    setForm({ ...form, vehicle_make: e.target.value })
                  }
                  className="rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  required
                  placeholder="Vehicle Model *"
                  value={form.vehicle_model}
                  onChange={(e) =>
                    setForm({ ...form, vehicle_model: e.target.value })
                  }
                  className="rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  required
                  type="number"
                  placeholder="Year *"
                  value={form.vehicle_year}
                  onChange={(e) =>
                    setForm({ ...form, vehicle_year: e.target.value })
                  }
                  className="rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <textarea
                rows={2}
                placeholder="Additional details..."
                value={form.additional_details}
                onChange={(e) =>
                  setForm({ ...form, additional_details: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
              <button
                type="submit"
                disabled={creating}
                className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#101F38] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
              >
                {creating && <Loader2 className="h-4 w-4 animate-spin" />}
                Create Order
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
