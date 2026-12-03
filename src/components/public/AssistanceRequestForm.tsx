"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import type { BatteryBrand } from "@/types/database";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getServicesByLocale } from "@/lib/i18n/localized-services";

const CANONICAL_SERVICE_VALUES = [
  "Battery Replacement",
  "Tyre Change",
  "Jump Start Assistance",
  "Emergency Fuel Delivery",
  "Locked Car Access Support",
] as const;

export function AssistanceRequestForm({
  brands = [],
  defaultService = "Battery Replacement",
  locale = "en",
}: {
  brands?: BatteryBrand[];
  defaultService?: string;
  locale?: Locale;
}) {
  const t = getDictionary(locale).forms.assistance;
  const localizedServices = getServicesByLocale(locale);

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
        setError(data.error || t.genericError);
      } else {
        setOrderNumber(data.orderNumber);
      }
    } catch {
      setError(t.networkError);
    } finally {
      setSubmitting(false);
    }
  }

  if (orderNumber) {
    const methodLabel =
      form.preferred_contact_method === "WhatsApp"
        ? t.whatsappMethod
        : t.phoneCall;
    return (
      <div className="card-brand border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600 mb-3" />
        <h3 className="text-xl font-bold text-[#0B2046] mb-2">
          {t.successTitle}
        </h3>
        <p className="text-sm text-[#1D3D73] mb-4">
          {t.successDesc}{" "}
          <span className="font-semibold">{methodLabel}</span>.
        </p>
        <div className="inline-block rounded-md bg-white border border-emerald-200 px-5 py-3 mb-6">
          <span className="block text-xs uppercase tracking-wider text-[#8A95A5]">
            {t.refLabel}
          </span>
          <span className="text-lg font-mono font-bold text-[#0B2046]">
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
            className="text-sm font-semibold text-[#0072C6] hover:underline cursor-pointer"
          >
            {t.submitAnother}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-brand p-6 sm:p-8 space-y-6">
      {error && (
        <div className="flex items-start gap-2.5 rounded-md border border-red-200 bg-red-50 p-3.5 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div>
        <h3 className="text-base font-bold text-[#0B2046] mb-4 pb-2 border-b border-[#D0D7DE]">
          {t.section1}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label-brand">{t.name}</label>
            <input
              type="text"
              required
              value={form.customer_name}
              onChange={(e) =>
                setForm({ ...form, customer_name: e.target.value })
              }
              placeholder={t.namePh}
              className="input-brand"
            />
          </div>
          <div>
            <label className="label-brand">{t.phone}</label>
            <input
              dir="ltr"
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+971 50 XXX XXXX"
              className="input-brand"
            />
          </div>
          <div>
            <label className="label-brand">{t.whatsapp}</label>
            <input
              dir="ltr"
              type="tel"
              value={form.whatsapp}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
              placeholder="+971 50 XXX XXXX"
              className="input-brand"
            />
          </div>
          <div>
            <label className="label-brand">{t.contactMethod}</label>
            <select
              value={form.preferred_contact_method}
              onChange={(e) =>
                setForm({ ...form, preferred_contact_method: e.target.value })
              }
              className="input-brand"
            >
              <option value="Phone Call">{t.phoneCall}</option>
              <option value="WhatsApp">{t.whatsappMethod}</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="label-brand">{t.serviceRequired}</label>
            <select
              value={form.service_type}
              onChange={(e) =>
                setForm({ ...form, service_type: e.target.value })
              }
              className="input-brand"
            >
              {CANONICAL_SERVICE_VALUES.map((val, idx) => (
                <option key={val} value={val}>
                  {localizedServices[idx]?.title ?? val}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {isBatteryService && (
        <div className="rounded-md bg-[#F4F6F9] border border-[#D0D7DE] p-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B2046] mb-3">
            {t.batteryPrefs}
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#1D3D73] mb-1">
                {t.brandPref}
              </label>
              {brands.length > 0 ? (
                <select
                  value={form.requested_battery_brand}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      requested_battery_brand: e.target.value,
                    })
                  }
                  className="input-brand"
                >
                  <option value="">{t.anyRecommend}</option>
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
                    setForm({
                      ...form,
                      requested_battery_brand: e.target.value,
                    })
                  }
                  placeholder={t.anyRecommend}
                  className="input-brand"
                />
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1D3D73] mb-1">
                {t.batteryType}
              </label>
              <select
                value={form.requested_battery_type}
                onChange={(e) =>
                  setForm({ ...form, requested_battery_type: e.target.value })
                }
                className="input-brand"
              >
                <option value="">{t.notSure}</option>
                <option value="SMF">SMF</option>
                <option value="AGM">AGM</option>
                <option value="EFB">EFB</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1D3D73] mb-1">
                {t.capacity}
              </label>
              <input
                type="text"
                value={form.requested_battery_capacity}
                onChange={(e) =>
                  setForm({
                    ...form,
                    requested_battery_capacity: e.target.value,
                  })
                }
                placeholder={t.capacityPh}
                className="input-brand"
              />
            </div>
          </div>
        </div>
      )}

      <div>
        <h3 className="text-base font-bold text-[#0B2046] mb-4 pb-2 border-b border-[#D0D7DE]">
          {t.section2}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label-brand">{t.emirate}</label>
            <select
              value={form.emirate}
              onChange={(e) => setForm({ ...form, emirate: e.target.value })}
              className="input-brand"
            >
              <option value="Dubai">{t.dubai}</option>
              <option value="Sharjah">{t.sharjah}</option>
            </select>
          </div>
          <div>
            <label className="label-brand">{t.area}</label>
            <input
              type="text"
              required
              value={form.area}
              onChange={(e) => setForm({ ...form, area: e.target.value })}
              placeholder={t.areaPh}
              className="input-brand"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="label-brand">{t.address}</label>
            <input
              type="text"
              required
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder={t.addressPh}
              className="input-brand"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="label-brand">{t.mapsLink}</label>
            <input
              dir="ltr"
              type="url"
              value={form.google_maps_link}
              onChange={(e) =>
                setForm({ ...form, google_maps_link: e.target.value })
              }
              placeholder="https://maps.google.com/..."
              className="input-brand"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-base font-bold text-[#0B2046] mb-4 pb-2 border-b border-[#D0D7DE]">
          {t.section3}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="label-brand">{t.vehicleMake}</label>
            <input
              type="text"
              required
              value={form.vehicle_make}
              onChange={(e) =>
                setForm({ ...form, vehicle_make: e.target.value })
              }
              placeholder={t.vehicleMakePh}
              className="input-brand"
            />
          </div>
          <div>
            <label className="label-brand">{t.vehicleModel}</label>
            <input
              type="text"
              required
              value={form.vehicle_model}
              onChange={(e) =>
                setForm({ ...form, vehicle_model: e.target.value })
              }
              placeholder={t.vehicleModelPh}
              className="input-brand"
            />
          </div>
          <div>
            <label className="label-brand">{t.vehicleYear}</label>
            <input
              dir="ltr"
              type="number"
              required
              min={1960}
              max={2030}
              value={form.vehicle_year}
              onChange={(e) =>
                setForm({ ...form, vehicle_year: e.target.value })
              }
              className="input-brand"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="label-brand">{t.details}</label>
            <textarea
              rows={3}
              value={form.additional_details}
              onChange={(e) =>
                setForm({ ...form, additional_details: e.target.value })
              }
              placeholder={t.detailsPh}
              className="textarea-brand"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary w-full sm:w-auto px-7 py-3"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {submitting ? t.submitting : t.submit}
      </button>
    </form>
  );
}
