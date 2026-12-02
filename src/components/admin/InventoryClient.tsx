"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Plus, Search, Loader2, X } from "lucide-react";
import type { BatteryBrand, BatteryProduct } from "@/types/database";

interface BalanceItem {
  battery_product_id: string;
  quantity: number;
  inventory_locations?: { name: string; location_type: string } | { name: string; location_type: string }[] | null;
}

export function InventoryClient({
  products,
  brands,
  balances,
  canManagePrices,
}: {
  products: BatteryProduct[];
  brands: BatteryBrand[];
  balances: BalanceItem[];
  canManagePrices: boolean;
}) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [brandFilter, setBrandFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [ampFilter, setAmpFilter] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<BatteryProduct | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    brand_id: brands[0]?.id ?? "",
    battery_type: "SMF",
    ampere_capacity: "70",
    model_number: "",
    sku: "",
    purchase_price: "0",
    selling_price: "0",
    warranty_months: "12",
    description: "",
    status: "active",
  });

  function openAdd() {
    setEditing(null);
    setForm({
      brand_id: brands[0]?.id ?? "",
      battery_type: "SMF",
      ampere_capacity: "70",
      model_number: "",
      sku: "",
      purchase_price: "0",
      selling_price: "0",
      warranty_months: "12",
      description: "",
      status: "active",
    });
    setError(null);
    setModalOpen(true);
  }

  function openEdit(p: BatteryProduct) {
    setEditing(p);
    setForm({
      brand_id: p.brand_id,
      battery_type: p.battery_type,
      ampere_capacity: String(p.ampere_capacity),
      model_number: p.model_number,
      sku: p.sku,
      purchase_price: String(p.purchase_price ?? 0),
      selling_price: String(p.selling_price ?? 0),
      warranty_months: String(p.warranty_months),
      description: p.description ?? "",
      status: p.status,
    });
    setError(null);
    setModalOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const supabase = createClient();
      const payload = {
        brand_id: form.brand_id,
        battery_type: form.battery_type,
        ampere_capacity: Number(form.ampere_capacity),
        model_number: form.model_number.trim(),
        sku: form.sku.trim(),
        purchase_price: Number(form.purchase_price),
        selling_price: Number(form.selling_price),
        warranty_months: Number(form.warranty_months),
        description: form.description.trim() || null,
        status: form.status,
      };

      const { error: dbErr } = editing
        ? await supabase
            .from("battery_products")
            .update(payload)
            .eq("id", editing.id)
        : await supabase.from("battery_products").insert(payload);

      if (dbErr) {
        setError(dbErr.message);
      } else {
        setModalOpen(false);
        router.refresh();
      }
    } catch {
      setError("Failed to save battery product.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleStatus(p: BatteryProduct) {
    const supabase = createClient();
    await supabase
      .from("battery_products")
      .update({ status: p.status === "active" ? "inactive" : "active" })
      .eq("id", p.id);
    router.refresh();
  }

  const getProductStock = (productId: string) => {
    const items = balances.filter((b) => b.battery_product_id === productId);
    const total = items.reduce((acc, item) => acc + (item.quantity || 0), 0);
    const locations = items
      .filter((i) => i.quantity > 0)
      .map((i) => {
        const loc = Array.isArray(i.inventory_locations)
          ? i.inventory_locations[0]
          : i.inventory_locations;
        return `${loc?.name ?? "Location"}: ${i.quantity}`;
      });
    return { total, locations };
  };

  const filtered = products.filter((p) => {
    const q = search.toLowerCase();
    const brandName = p.battery_brands?.name?.toLowerCase() ?? "";
    const matchSearch =
      !q ||
      p.model_number.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      brandName.includes(q);
    const matchBrand = !brandFilter || p.brand_id === brandFilter;
    const matchType = !typeFilter || p.battery_type === typeFilter;
    const matchAmp = !ampFilter || String(p.ampere_capacity) === ampFilter;
    return matchSearch && matchBrand && matchType && matchAmp;
  });

  const uniqueAmps = Array.from(
    new Set(products.map((p) => p.ampere_capacity))
  ).sort((a, b) => a - b);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#101F38]">
            Battery Inventory Catalog
          </h1>
          <p className="text-sm text-slate-500">
            Product definitions are separated from ledger-calculated stock
            balances.
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 rounded-md bg-[#101F38] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#192E52] cursor-pointer"
        >
          <Plus className="h-4 w-4 text-[#F49A17]" />
          Add Battery Product
        </button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-white p-4 rounded-lg border border-slate-200">
        <div className="relative">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search SKU, model, brand..."
            className="w-full rounded-md border border-slate-300 pl-9 pr-3 py-2 text-sm"
          />
        </div>
        <select
          value={brandFilter}
          onChange={(e) => setBrandFilter(e.target.value)}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
        >
          <option value="">All Brands</option>
          {brands.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
        >
          <option value="">All Types (SMF/AGM/EFB)</option>
          <option value="SMF">SMF</option>
          <option value="AGM">AGM</option>
          <option value="EFB">EFB</option>
        </select>
        <select
          value={ampFilter}
          onChange={(e) => setAmpFilter(e.target.value)}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
        >
          <option value="">All Capacities (Ah)</option>
          {uniqueAmps.map((amp) => (
            <option key={amp} value={String(amp)}>
              {amp} Ah
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-600">
            <tr>
              <th className="px-4 py-3">Brand / Model</th>
              <th className="px-4 py-3">SKU</th>
              <th className="px-4 py-3">Type / Ah</th>
              {canManagePrices && <th className="px-4 py-3">Prices (AED)</th>}
              <th className="px-4 py-3">Available Stock</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={canManagePrices ? 7 : 6}
                  className="px-4 py-8 text-center text-slate-500"
                >
                  No battery products found.
                </td>
              </tr>
            ) : (
              filtered.map((p) => {
                const stock = getProductStock(p.id);
                return (
                  <tr key={p.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[#101F38]">
                        {p.battery_brands?.name} {p.model_number}
                      </div>
                      <div className="text-xs text-slate-500">
                        Warranty: {p.warranty_months} months
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs">{p.sku}</td>
                    <td className="px-4 py-3">
                      <span className="inline-block rounded bg-slate-100 px-2 py-0.5 text-xs font-semibold text-[#101F38] mr-1.5">
                        {p.battery_type}
                      </span>
                      <span className="text-xs text-slate-600">
                        {p.ampere_capacity}Ah
                      </span>
                    </td>
                    {canManagePrices && (
                      <td className="px-4 py-3 text-xs">
                        <div>Buy: {Number(p.purchase_price ?? 0).toFixed(2)}</div>
                        <div className="font-semibold text-[#101F38]">
                          Sell: {Number(p.selling_price).toFixed(2)}
                        </div>
                      </td>
                    )}
                    <td className="px-4 py-3">
                      <div className="font-bold text-[#101F38]">
                        {stock.total} units
                      </div>
                      {stock.locations.length > 0 && (
                        <div className="text-[11px] text-slate-500">
                          {stock.locations.join(" · ")}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          p.status === "active"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        className="text-xs font-semibold text-[#1479D1] hover:underline cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleStatus(p)}
                        className="text-xs font-semibold text-slate-600 hover:underline cursor-pointer"
                      >
                        {p.status === "active" ? "Deactivate" : "Activate"}
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-[#101F38]">
                {editing ? "Edit Battery Product" : "Add Battery Product"}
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

            <form onSubmit={handleSave} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Brand *
                  </label>
                  <select
                    required
                    value={form.brand_id}
                    onChange={(e) =>
                      setForm({ ...form, brand_id: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
                  >
                    {brands.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Battery Type *
                  </label>
                  <select
                    value={form.battery_type}
                    onChange={(e) =>
                      setForm({ ...form, battery_type: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
                  >
                    <option value="SMF">SMF</option>
                    <option value="AGM">AGM</option>
                    <option value="EFB">EFB</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Model Number *
                  </label>
                  <input
                    required
                    value={form.model_number}
                    onChange={(e) =>
                      setForm({ ...form, model_number: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    SKU *
                  </label>
                  <input
                    required
                    value={form.sku}
                    onChange={(e) => setForm({ ...form, sku: e.target.value })}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Capacity (Ah) *
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={form.ampere_capacity}
                    onChange={(e) =>
                      setForm({ ...form, ampere_capacity: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Purchase Price
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min={0}
                    value={form.purchase_price}
                    onChange={(e) =>
                      setForm({ ...form, purchase_price: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Selling Price
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min={0}
                    value={form.selling_price}
                    onChange={(e) =>
                      setForm({ ...form, selling_price: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Warranty (Months)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.warranty_months}
                    onChange={(e) =>
                      setForm({ ...form, warranty_months: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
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
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
