"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";

export function BatteryEnquiryForm() {
  const [form, setForm] = useState({
    vehicle_make: "",
    vehicle_model: "",
    vehicle_year: new Date().getFullYear().toString(),
    current_battery_type: "",
    required_battery_info: "",
    customer_name: "",
    phone: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/public/battery-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please check your details and try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600 mb-2" />
        <h3 className="text-lg font-bold text-[#101F38] mb-1">
          Battery Enquiry Submitted
        </h3>
        <p className="text-sm text-slate-700 mb-4">
          Thank you. Our technical team will review your vehicle specifications
          and contact you with compatible battery options.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-sm font-semibold text-[#1479D1] hover:underline"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-slate-200 bg-white p-6 space-y-4 shadow-xs"
    >
      {error && (
        <div className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Vehicle Make *
          </label>
          <input
            type="text"
            required
            value={form.vehicle_make}
            onChange={(e) => setForm({ ...form, vehicle_make: e.target.value })}
            placeholder="e.g. Mercedes-Benz"
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Vehicle Model *
          </label>
          <input
            type="text"
            required
            value={form.vehicle_model}
            onChange={(e) => setForm({ ...form, vehicle_model: e.target.value })}
            placeholder="e.g. C200"
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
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
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Current Battery Type (Optional)
          </label>
          <select
            value={form.current_battery_type}
            onChange={(e) =>
              setForm({ ...form, current_battery_type: e.target.value })
            }
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
          >
            <option value="">Not sure</option>
            <option value="SMF">SMF</option>
            <option value="AGM">AGM</option>
            <option value="EFB">EFB</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Customer Name *
          </label>
          <input
            type="text"
            required
            value={form.customer_name}
            onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
            placeholder="Your name"
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">
          Phone Number *
        </label>
        <input
          type="tel"
          required
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder="+971 50 XXX XXXX"
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">
          Required Battery Information *
        </label>
        <textarea
          rows={3}
          required
          value={form.required_battery_info}
          onChange={(e) =>
            setForm({ ...form, required_battery_info: e.target.value })
          }
          placeholder="Capacity (Ah), symptoms, or location in Dubai / Sharjah"
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-2 rounded-md bg-[#101F38] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#192E52] disabled:opacity-60 cursor-pointer"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {submitting ? "Sending Enquiry..." : "Submit Battery Enquiry"}
      </button>
    </form>
  );
}
