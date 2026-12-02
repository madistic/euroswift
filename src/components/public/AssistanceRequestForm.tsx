"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import type { BatteryBrand } from "@/types/database";

const SERVICE_TYPES = [
  "Battery Replacement",
  "Tyre Change",
  "Jump Start Assistance",
  "Emergency Fuel Delivery",
  "Locked Car Access Support",
] as const;

export function AssistanceRequestForm({
  brands = [],
  defaultService = "Battery Replacement",
}: {
  brands?: BatteryBrand[];
  defaultService?: string;
}) {
  const [form, setForm] = useState({
    customer_name: "",
    phone: "",
    whatsapp: "",
    service_type: defaultService,
    emirate: "Dubai",
    area: "",
    address: "",
    google_maps_link: "",
    vehicle_make: "",
    vehicle_model: "",
    vehicle_year: new Date().getFullYear().toString(),
    additional_details: "",
    preferred_contact_method: "Phone Call",
    requested_battery_brand: "",
    requested_battery_type: "",
    requested_battery_capacity: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  const isBatteryService = form.service_type === "Battery Replacement";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/public/assistance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please check your inputs and try again.");
      } else {
        setOrderNumber(data.orderNumber);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (orderNumber) {
    return (
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600 mb-3" />
        <h3 className="text-xl font-bold text-[#101F38] mb-2">
          Assistance Request Received
        </h3>
        <p className="text-sm text-slate-700 mb-4">
          Your service request has been logged with status{" "}
          <span className="font-semibold">Pending</span>. Our dispatch team will
          contact you via {form.preferred_contact_method}.
        </p>
        <div className="inline-block rounded-md bg-white border border-emerald-200 px-5 py-3 mb-6">
          <span className="block text-xs uppercase tracking-wider text-slate-500">
            Service Request Reference
          </span>
          <span className="text-lg font-mono font-bold text-[#101F38]">
            {orderNumber}
          </span>
        </div>
        <div>
          <button
            type="button"
            onClick={() => {
              setOrderNumber(null);
              setForm((prev) => ({
                ...prev,
                customer_name: "",
                phone: "",
                whatsapp: "",
                area: "",
                address: "",
                google_maps_link: "",
                additional_details: "",
              }));
            }}
            className="text-sm font-semibold text-[#1479D1] hover:underline"
          >
            Submit another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-6"
    >
      {error && (
        <div className="flex items-start gap-2.5 rounded-md border border-red-200 bg-red-50 p-3.5 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div>
        <h3 className="text-base font-bold text-[#101F38] mb-4 pb-2 border-b border-slate-100">
          1. Contact &amp; Service Details
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Customer Name *
            </label>
            <input
              type="text"
              required
              value={form.customer_name}
              onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
              placeholder="Full name"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#1479D1] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Phone Number *
            </label>
            <input
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+971 50 XXX XXXX"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#1479D1] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              WhatsApp Number (Optional)
            </label>
            <input
              type="tel"
              value={form.whatsapp}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
              placeholder="+971 50 XXX XXXX"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#1479D1] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Preferred Contact Method *
            </label>
            <select
              value={form.preferred_contact_method}
              onChange={(e) =>
                setForm({ ...form, preferred_contact_method: e.target.value })
              }
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#1479D1] focus:outline-none bg-white"
            >
              <option value="Phone Call">Phone Call</option>
              <option value="WhatsApp">WhatsApp</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Service Required *
            </label>
            <select
              value={form.service_type}
              onChange={(e) => setForm({ ...form, service_type: e.target.value })}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#1479D1] focus:outline-none bg-white"
            >
              {SERVICE_TYPES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {isBatteryService && (
        <div className="rounded-md bg-slate-50 border border-slate-200 p-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#101F38] mb-3">
            Battery Preferences (Optional)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Brand Preference
              </label>
              {brands.length > 0 ? (
                <select
                  value={form.requested_battery_brand}
                  onChange={(e) =>
                    setForm({ ...form, requested_battery_brand: e.target.value })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
                >
                  <option value="">Any / Recommend</option>
                  {brands.map((b) => (
                    <option key={b.id} value={b.name}>
                      {b.name}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  value={form.requested_battery_brand}
                  onChange={(e) =>
                    setForm({ ...form, requested_battery_brand: e.target.value })
                  }
                  placeholder="Optional"
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
                />
              )}
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Battery Type
              </label>
              <select
                value={form.requested_battery_type}
                onChange={(e) =>
                  setForm({ ...form, requested_battery_type: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                <option value="">Not Sure</option>
                <option value="SMF">SMF (Sealed Maintenance Free)</option>
                <option value="AGM">AGM (Absorbent Glass Mat)</option>
                <option value="EFB">EFB (Enhanced Flooded)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Capacity (Ah)
              </label>
              <input
                type="text"
                value={form.requested_battery_capacity}
                onChange={(e) =>
                  setForm({ ...form, requested_battery_capacity: e.target.value })
                }
                placeholder="e.g. 70Ah"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
              />
            </div>
          </div>
        </div>
      )}

      <div>
        <h3 className="text-base font-bold text-[#101F38] mb-4 pb-2 border-b border-slate-100">
          2. Location Details
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Emirate *
            </label>
            <select
              value={form.emirate}
              onChange={(e) => setForm({ ...form, emirate: e.target.value })}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
            >
              <option value="Dubai">Dubai</option>
              <option value="Sharjah">Sharjah</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Area / Community *
            </label>
            <input
              type="text"
              required
              value={form.area}
              onChange={(e) => setForm({ ...form, area: e.target.value })}
              placeholder="e.g. Al Barsha, Marina, Al Nahda"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Full Location / Address *
            </label>
            <input
              type="text"
              required
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="Street, building, parking level, or highway landmark"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Google Maps Location Link (Optional)
            </label>
            <input
              type="url"
              value={form.google_maps_link}
              onChange={(e) =>
                setForm({ ...form, google_maps_link: e.target.value })
              }
              placeholder="https://maps.google.com/..."
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-base font-bold text-[#101F38] mb-4 pb-2 border-b border-slate-100">
          3. Vehicle Details
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Vehicle Make *
            </label>
            <input
              type="text"
              required
              value={form.vehicle_make}
              onChange={(e) => setForm({ ...form, vehicle_make: e.target.value })}
              placeholder="e.g. Toyota, Nissan, BMW"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Vehicle Model *
            </label>
            <input
              type="text"
              required
              value={form.vehicle_model}
              onChange={(e) => setForm({ ...form, vehicle_model: e.target.value })}
              placeholder="e.g. Camry, Patrol, X5"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Vehicle Year *
            </label>
            <input
              type="number"
              required
              min={1960}
              max={2030}
              value={form.vehicle_year}
              onChange={(e) => setForm({ ...form, vehicle_year: e.target.value })}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Additional Details
            </label>
            <textarea
              rows={3}
              value={form.additional_details}
              onChange={(e) =>
                setForm({ ...form, additional_details: e.target.value })
              }
              placeholder="Describe the issue, parking access notes, or any special instructions"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-[#F49A17] px-6 py-3 text-sm font-bold text-[#101F38] hover:bg-[#D9820B] disabled:opacity-60 transition-colors cursor-pointer"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {submitting ? "Submitting Request..." : "Submit Assistance Request"}
      </button>
    </form>
  );
}
