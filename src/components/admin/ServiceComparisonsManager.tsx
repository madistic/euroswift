"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { normalizeImageUrl } from "@/lib/image-url";
import { BeforeAfterSlider } from "@/components/public/BeforeAfterSlider";
import { SERVICES_DATA } from "@/lib/services-data";
import type { ServiceComparison } from "@/types/database";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Eye,
  EyeOff,
  Save,
} from "lucide-react";

const FOCAL_OPTIONS = [
  { value: "center center", label: "Center" },
  { value: "center top", label: "Top" },
  { value: "center bottom", label: "Bottom" },
  { value: "left center", label: "Left" },
  { value: "right center", label: "Right" },
];

export function ServiceComparisonsManager({
  initialComparisons,
}: {
  initialComparisons: ServiceComparison[];
}) {
  const router = useRouter();
  const [selectedSlug, setSelectedSlug] = useState(SERVICES_DATA[0].slug);

  const getInitialForm = (slug: string) => {
    const existing = initialComparisons.find((c) => c.service_slug === slug);
    const serviceMeta = SERVICES_DATA.find((s) => s.slug === slug);
    return {
      service_slug: slug,
      service_title: existing?.service_title ?? serviceMeta?.title ?? slug,
      before_image_url: existing?.before_image_url ?? "",
      after_image_url: existing?.after_image_url ?? "",
      before_focal_position: existing?.before_focal_position ?? "center center",
      after_focal_position: existing?.after_focal_position ?? "center center",
      comparison_title: existing?.comparison_title ?? "",
      description: existing?.description ?? "",
      alt_text: existing?.alt_text ?? "",
      display_order: String(existing?.display_order ?? 0),
      is_published: existing?.is_published ?? false,
    };
  };

  const [form, setForm] = useState(() => getInitialForm(SERVICES_DATA[0].slug));
  const [beforeBroken, setBeforeBroken] = useState(false);
  const [afterBroken, setAfterBroken] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  function selectService(slug: string) {
    setSelectedSlug(slug);
    setForm(getInitialForm(slug));
    setBeforeBroken(false);
    setAfterBroken(false);
    setMsg(null);
  }

  const beforeNorm = normalizeImageUrl(form.before_image_url);
  const afterNorm = normalizeImageUrl(form.after_image_url);
  const canPublish =
    beforeNorm.valid && afterNorm.valid && !beforeBroken && !afterBroken;

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);

    if (form.before_image_url.trim() && !beforeNorm.valid) {
      setMsg({ type: "err", text: `Before URL: ${beforeNorm.error}` });
      return;
    }
    if (form.after_image_url.trim() && !afterNorm.valid) {
      setMsg({ type: "err", text: `After URL: ${afterNorm.error}` });
      return;
    }
    if (form.is_published && !canPublish) {
      setMsg({
        type: "err",
        text: "Both Before and After image URLs must be valid and publicly accessible before publishing.",
      });
      return;
    }

    setSaving(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.from("service_comparisons").upsert(
        {
          service_slug: form.service_slug,
          service_title: form.service_title,
          before_image_url: form.before_image_url.trim() || null,
          after_image_url: form.after_image_url.trim() || null,
          before_focal_position: form.before_focal_position,
          after_focal_position: form.after_focal_position,
          comparison_title: form.comparison_title.trim() || null,
          description: form.description.trim() || null,
          alt_text: form.alt_text.trim() || null,
          display_order: Number(form.display_order || 0),
          is_published: form.is_published,
        },
        { onConflict: "service_slug" }
      );

      if (error) {
        setMsg({ type: "err", text: error.message });
      } else {
        setMsg({
          type: "ok",
          text: `Saved Before & After settings for ${form.service_title}.`,
        });
        router.refresh();
      }
    } catch {
      setMsg({ type: "err", text: "Failed to save comparison settings." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Service Selector List */}
      <div className="lg:col-span-4 space-y-2">
        <div className="rounded-lg border border-slate-200 bg-white p-3 space-y-1.5">
          <div className="px-2 py-1 text-xs font-bold uppercase tracking-wider text-slate-500">
            Select Service
          </div>
          {SERVICES_DATA.map((service) => {
            const record = initialComparisons.find(
              (c) => c.service_slug === service.slug
            );
            const active = selectedSlug === service.slug;
            return (
              <button
                key={service.slug}
                type="button"
                onClick={() => selectService(service.slug)}
                className={`w-full flex items-center justify-between rounded-md px-3 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#0B2046] text-white"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span>{service.title}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                    record?.is_published
                      ? "bg-emerald-500/20 text-emerald-300"
                      : active
                        ? "bg-white/15 text-slate-200"
                        : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {record?.is_published ? "Published" : "Draft"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Editor Form & Live Previews */}
      <div className="lg:col-span-8">
        <form
          onSubmit={handleSave}
          className="rounded-lg border border-slate-200 bg-white p-6 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-[#0B2046]">
                {form.service_title} &mdash; Before &amp; After
              </h2>
              <p className="text-xs text-slate-500">
                Supports direct HTTPS image URLs and public Google Drive share
                links.{" "}
                <a
                  href={`/en/services/${form.service_slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0072C6] hover:underline font-medium"
                >
                  Preview EN
                </a>
                {" · "}
                <a
                  href={`/ar/services/${form.service_slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0072C6] hover:underline font-medium"
                >
                  Preview AR
                </a>
              </p>
            </div>

            <button
              type="button"
              disabled={!canPublish && !form.is_published}
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  is_published: !prev.is_published,
                }))
              }
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer disabled:opacity-50 ${
                form.is_published
                  ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                  : "bg-slate-100 text-slate-700 border border-slate-200"
              }`}
            >
              {form.is_published ? (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  Section Enabled (Published)
                </>
              ) : (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  Section Disabled (Hidden)
                </>
              )}
            </button>
          </div>

          {msg && (
            <div
              className={`flex items-start gap-2 rounded-md border p-3 text-sm ${
                msg.type === "ok"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : "bg-red-50 border-red-200 text-red-700"
              }`}
            >
              {msg.type === "ok" ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              )}
              <span>{msg.text}</span>
            </div>
          )}

          {/* Before & After Inputs + Previews */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Before Image URL
                </label>
                <input
                  type="url"
                  value={form.before_image_url}
                  onChange={(e) => {
                    setBeforeBroken(false);
                    setForm({ ...form, before_image_url: e.target.value });
                  }}
                  placeholder="https://... or Google Drive share URL"
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                {beforeNorm.isGoogleDrive && (
                  <p className="mt-1 text-[11px] text-[#0072C6]">
                    Google Drive link detected &amp; converted to direct image
                    URL.
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Before Focal Position
                </label>
                <select
                  value={form.before_focal_position}
                  onChange={(e) =>
                    setForm({ ...form, before_focal_position: e.target.value })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
                >
                  {FOCAL_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="aspect-[16/10] w-full overflow-hidden rounded-md border border-slate-200 bg-slate-50 flex items-center justify-center">
                {beforeNorm.valid && !beforeBroken ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={beforeNorm.url}
                    alt="Before preview"
                    onError={() => setBeforeBroken(true)}
                    style={{ objectPosition: form.before_focal_position }}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="px-4 text-center text-xs text-slate-400">
                    {beforeBroken
                      ? "Failed to load Before image (check public access)"
                      : "Before preview"}
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  After Image URL
                </label>
                <input
                  type="url"
                  value={form.after_image_url}
                  onChange={(e) => {
                    setAfterBroken(false);
                    setForm({ ...form, after_image_url: e.target.value });
                  }}
                  placeholder="https://... or Google Drive share URL"
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                {afterNorm.isGoogleDrive && (
                  <p className="mt-1 text-[11px] text-[#0072C6]">
                    Google Drive link detected &amp; converted to direct image
                    URL.
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  After Focal Position
                </label>
                <select
                  value={form.after_focal_position}
                  onChange={(e) =>
                    setForm({ ...form, after_focal_position: e.target.value })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
                >
                  {FOCAL_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="aspect-[16/10] w-full overflow-hidden rounded-md border border-slate-200 bg-slate-50 flex items-center justify-center">
                {afterNorm.valid && !afterBroken ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={afterNorm.url}
                    alt="After preview"
                    onError={() => setAfterBroken(true)}
                    style={{ objectPosition: form.after_focal_position }}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="px-4 text-center text-xs text-slate-400">
                    {afterBroken
                      ? "Failed to load After image (check public access)"
                      : "After preview"}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Optional Metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Comparison Title (Optional)
              </label>
              <input
                type="text"
                value={form.comparison_title}
                onChange={(e) =>
                  setForm({ ...form, comparison_title: e.target.value })
                }
                placeholder="e.g. Corroded Terminal & Battery Replacement"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Display Order
              </label>
              <input
                type="number"
                value={form.display_order}
                onChange={(e) =>
                  setForm({ ...form, display_order: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Short Description (Optional)
              </label>
              <textarea
                rows={2}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Describe the before & after transformation..."
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Accessibility Alt Text (Optional)
              </label>
              <input
                type="text"
                value={form.alt_text}
                onChange={(e) => setForm({ ...form, alt_text: e.target.value })}
                placeholder="Descriptive alt text for screen readers"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          {/* Interactive Slider Preview */}
          {beforeNorm.valid && afterNorm.valid && (
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Interactive Slider Preview
              </div>
              <BeforeAfterSlider
                beforeUrl={form.before_image_url}
                afterUrl={form.after_image_url}
                beforePosition={form.before_focal_position}
                afterPosition={form.after_focal_position}
                hideOnError={false}
              />
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-md bg-[#FF8000] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#E06D00] disabled:opacity-60 cursor-pointer"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              Save Comparison
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
