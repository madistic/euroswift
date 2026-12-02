"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Loader2, Plus } from "lucide-react";
import type { BatteryBrand, BusinessSettings } from "@/types/database";

export function SettingsClient({
  settings,
  brands,
}: {
  settings: BusinessSettings;
  brands: BatteryBrand[];
}) {
  const router = useRouter();
  const [form, setForm] = useState({
    business_name: settings.business_name,
    official_phone: settings.official_phone ?? "",
    whatsapp_number: settings.whatsapp_number ?? "",
    business_email: settings.business_email ?? "",
    availability_text: settings.availability_text,
    default_currency: settings.default_currency,
    default_warranty_months: String(settings.default_warranty_months),
  });
  const [newBrand, setNewBrand] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    const supabase = createClient();
    const { error } = await supabase
      .from("business_settings")
      .update({
        business_name: form.business_name.trim(),
        official_phone: form.official_phone.trim() || null,
        whatsapp_number: form.whatsapp_number.trim() || null,
        business_email: form.business_email.trim() || null,
        availability_text: form.availability_text.trim(),
        default_currency: form.default_currency.trim() || "AED",
        default_warranty_months: Number(form.default_warranty_months || 12),
      })
      .eq("id", settings.id);

    setSaving(false);
    setMsg(error ? error.message : "Business settings saved.");
    router.refresh();
  }

  async function handleAddBrand(e: React.FormEvent) {
    e.preventDefault();
    if (!newBrand.trim()) return;
    const supabase = createClient();
    await supabase
      .from("battery_brands")
      .insert({ name: newBrand.trim(), is_active: true });
    setNewBrand("");
    router.refresh();
  }

  async function toggleBrand(b: BatteryBrand) {
    const supabase = createClient();
    await supabase
      .from("battery_brands")
      .update({ is_active: !b.is_active })
      .eq("id", b.id);
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#101F38]">
          Business &amp; Admin Settings
        </h1>
        <p className="text-sm text-slate-500">
          Public contact details and configured battery brands update the
          public website automatically.
        </p>
      </div>

      {msg && (
        <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
          {msg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form
          onSubmit={handleSaveSettings}
          className="rounded-lg border border-slate-200 bg-white p-6 space-y-4"
        >
          <h2 className="text-base font-bold text-[#101F38]">
            Official Business Details
          </h2>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Business Name
            </label>
            <input
              required
              value={form.business_name}
              onChange={(e) =>
                setForm({ ...form, business_name: e.target.value })
              }
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Official Phone Number
              </label>
              <input
                value={form.official_phone}
                onChange={(e) =>
                  setForm({ ...form, official_phone: e.target.value })
                }
                placeholder="+971 ..."
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                WhatsApp Number
              </label>
              <input
                value={form.whatsapp_number}
                onChange={(e) =>
                  setForm({ ...form, whatsapp_number: e.target.value })
                }
                placeholder="+971 ..."
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Business Email
            </label>
            <input
              type="email"
              value={form.business_email}
              onChange={(e) =>
                setForm({ ...form, business_email: e.target.value })
              }
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Availability
              </label>
              <input
                value={form.availability_text}
                onChange={(e) =>
                  setForm({ ...form, availability_text: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Currency
              </label>
              <input
                value={form.default_currency}
                onChange={(e) =>
                  setForm({ ...form, default_currency: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Default Warranty (Mo)
              </label>
              <input
                type="number"
                value={form.default_warranty_months}
                onChange={(e) =>
                  setForm({ ...form, default_warranty_months: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-md bg-[#101F38] px-4 py-2 text-sm font-semibold text-white hover:bg-[#192E52] cursor-pointer"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            Save Settings
          </button>
        </form>

        <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="text-base font-bold text-[#101F38]">
            Configured Battery Brands
          </h2>
          <form onSubmit={handleAddBrand} className="flex gap-2">
            <input
              value={newBrand}
              onChange={(e) => setNewBrand(e.target.value)}
              placeholder="Add battery brand name..."
              className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-md bg-[#1479D1] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Add
            </button>
          </form>

          <ul className="divide-y divide-slate-100 text-sm">
            {brands.length === 0 ? (
              <li className="py-4 text-slate-500 text-xs">
                No battery brands configured yet.
              </li>
            ) : (
              brands.map((b) => (
                <li
                  key={b.id}
                  className="py-2.5 flex items-center justify-between"
                >
                  <span
                    className={
                      b.is_active
                        ? "font-medium text-[#101F38]"
                        : "text-slate-400 line-through"
                    }
                  >
                    {b.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleBrand(b)}
                    className="text-xs font-semibold text-[#1479D1] hover:underline cursor-pointer"
                  >
                    {b.is_active ? "Disable" : "Enable"}
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
