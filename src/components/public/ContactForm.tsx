"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export function ContactForm({ locale = "en" }: { locale?: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.forms.contact;
  const errDict = dict.forms.assistance;

  const [form, setForm] = useState({
    customer_name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || errDict.genericError);
      } else {
        setSubmitted(true);
      }
    } catch {
      setError(errDict.networkError);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="card-brand border-emerald-200 bg-emerald-50 p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600 mb-2" />
        <h3 className="text-lg font-bold text-[#0B2046] mb-1">
          {t.successTitle}
        </h3>
        <p className="text-sm text-[#1D3D73] mb-4">{t.successDesc}</p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setForm({ customer_name: "", phone: "", email: "", message: "" });
          }}
          className="text-sm font-semibold text-[#0072C6] hover:underline cursor-pointer"
        >
          {t.another}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-brand p-6 space-y-4">
      {error && (
        <div className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div>
        <label className="label-brand">{t.name}</label>
        <input
          type="text"
          required
          value={form.customer_name}
          onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
          placeholder={t.namePh}
          className="input-brand"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
          <label className="label-brand">{t.email}</label>
          <input
            dir="ltr"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@example.com"
            className="input-brand"
          />
        </div>
      </div>

      <div>
        <label className="label-brand">{t.message}</label>
        <textarea
          rows={4}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder={t.messagePh}
          className="textarea-brand"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary w-full sm:w-auto px-6 py-2.5"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {submitting ? t.submitting : t.submit}
      </button>
    </form>
  );
}
