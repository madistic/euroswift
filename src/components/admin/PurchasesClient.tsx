"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Plus, Loader2, CheckCircle, X } from "lucide-react";
import type { BatteryProduct } from "@/types/database";

interface Supplier {
  id: string;
  name: string;
  contact_number: string | null;
}

interface Purchase {
  id: string;
  purchase_reference: string;
  purchase_date: string;
  total_amount: number;
  payment_status: string;
  receive_status: string;
  suppliers: { name: string } | null;
}

export function PurchasesClient({
  purchases,
  suppliers,
  products,
  isAdmin,
}: {
  purchases: Purchase[];
  suppliers: Supplier[];
  products: BatteryProduct[];
  isAdmin: boolean;
}) {
  const router = useRouter();
  const [supplierModal, setSupplierModal] = useState(false);
  const [purchaseModal, setPurchaseModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const [supForm, setSupForm] = useState({
    name: "",
    contact_number: "",
    email: "",
    address: "",
  });

  const [purForm, setPurForm] = useState({
    purchase_reference: `PO-${Date.now().toString().slice(-6)}`,
    supplier_id: suppliers[0]?.id ?? "",
    purchase_date: new Date().toISOString().slice(0, 10),
    battery_product_id: products[0]?.id ?? "",
    quantity: "10",
    unit_purchase_price: String(products[0]?.purchase_price ?? 0),
    payment_status: "Pending",
    notes: "",
  });

  async function handleCreateSupplier(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      const supabase = createClient();
      const { error } = await supabase.from("suppliers").insert({
        name: supForm.name.trim(),
        contact_number: supForm.contact_number.trim() || null,
        email: supForm.email.trim() || null,
        address: supForm.address.trim() || null,
      });
      if (error) setMsg({ type: "err", text: error.message });
      else {
        setSupplierModal(false);
        setSupForm({ name: "", contact_number: "", email: "", address: "" });
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleCreatePurchase(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      const supabase = createClient();
      const qty = Number(purForm.quantity);
      const price = Number(purForm.unit_purchase_price);
      const total = qty * price;

      const { data: po, error: poErr } = await supabase
        .from("purchases")
        .insert({
          purchase_reference: purForm.purchase_reference.trim(),
          supplier_id: purForm.supplier_id,
          purchase_date: purForm.purchase_date,
          total_amount: total,
          payment_status: purForm.payment_status,
          receive_status: "Ordered",
          notes: purForm.notes.trim() || null,
        })
        .select("id")
        .single();

      if (poErr || !po) {
        setMsg({ type: "err", text: poErr?.message ?? "Failed to create PO." });
        setSaving(false);
        return;
      }

      const { error: itemErr } = await supabase.from("purchase_items").insert({
        purchase_id: po.id,
        battery_product_id: purForm.battery_product_id,
        quantity: qty,
        unit_purchase_price: price,
      });

      if (itemErr) {
        setMsg({ type: "err", text: itemErr.message });
      } else {
        setPurchaseModal(false);
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleReceivePurchase(purchaseId: string) {
    setMsg(null);
    setSaving(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.rpc("receive_purchase_order", {
        p_purchase_id: purchaseId,
      });
      if (error) setMsg({ type: "err", text: error.message });
      else {
        setMsg({
          type: "ok",
          text: "Purchase received and warehouse stock updated.",
        });
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#101F38]">
            Suppliers &amp; Purchase Management
          </h1>
          <p className="text-sm text-slate-500">
            Warehouse stock increases only when a purchase is marked as
            Received.
          </p>
        </div>
        {isAdmin && (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setSupplierModal(true)}
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#101F38] hover:bg-slate-50 cursor-pointer"
            >
              Add Supplier
            </button>
            <button
              type="button"
              onClick={() => setPurchaseModal(true)}
              className="inline-flex items-center gap-2 rounded-md bg-[#101F38] px-4 py-2 text-sm font-semibold text-white hover:bg-[#192E52] cursor-pointer"
            >
              <Plus className="h-4 w-4 text-[#F49A17]" />
              New Purchase Order
            </button>
          </div>
        )}
      </div>

      {msg && (
        <div
          className={`rounded-md border p-3 text-sm ${
            msg.type === "ok"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          {msg.text}
        </div>
      )}

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-600">
            <tr>
              <th className="px-4 py-3">Reference</th>
              <th className="px-4 py-3">Supplier</th>
              <th className="px-4 py-3">Date</th>
              {isAdmin && <th className="px-4 py-3">Total (AED)</th>}
              <th className="px-4 py-3">Payment</th>
              <th className="px-4 py-3">Receive Status</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {purchases.length === 0 ? (
              <tr>
                <td
                  colSpan={isAdmin ? 7 : 6}
                  className="px-4 py-8 text-center text-slate-500"
                >
                  No purchase orders recorded.
                </td>
              </tr>
            ) : (
              purchases.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-3 font-mono text-xs font-semibold">
                    {p.purchase_reference}
                  </td>
                  <td className="px-4 py-3 text-xs">
                    {p.suppliers?.name ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">
                    {p.purchase_date}
                  </td>
                  {isAdmin && (
                    <td className="px-4 py-3 font-semibold">
                      {Number(p.total_amount).toFixed(2)}
                    </td>
                  )}
                  <td className="px-4 py-3 text-xs">{p.payment_status}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        p.receive_status === "Received"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {p.receive_status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {p.receive_status === "Ordered" ? (
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => handleReceivePurchase(p.id)}
                        className="inline-flex items-center gap-1 rounded bg-[#1479D1] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#0F62AC] cursor-pointer"
                      >
                        <CheckCircle className="h-3.5 w-3.5" />
                        Mark Received
                      </button>
                    ) : (
                      <span className="text-xs text-slate-400">Completed</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add Supplier Modal */}
      {supplierModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-[#101F38]">Add Supplier</h2>
              <button
                type="button"
                onClick={() => setSupplierModal(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreateSupplier} className="space-y-3">
              <input
                required
                placeholder="Supplier Name *"
                value={supForm.name}
                onChange={(e) =>
                  setSupForm({ ...supForm, name: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                placeholder="Contact Number"
                value={supForm.contact_number}
                onChange={(e) =>
                  setSupForm({ ...supForm, contact_number: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                type="email"
                placeholder="Email"
                value={supForm.email}
                onChange={(e) =>
                  setSupForm({ ...supForm, email: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                placeholder="Address"
                value={supForm.address}
                onChange={(e) =>
                  setSupForm({ ...supForm, address: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
              <button
                type="submit"
                disabled={saving}
                className="w-full rounded-md bg-[#101F38] px-4 py-2 text-sm font-semibold text-white"
              >
                {saving ? "Saving..." : "Save Supplier"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* New Purchase Order Modal */}
      {purchaseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-[#101F38]">
                Create Purchase Order
              </h2>
              <button
                type="button"
                onClick={() => setPurchaseModal(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreatePurchase} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Purchase Reference *
                </label>
                <input
                  required
                  value={purForm.purchase_reference}
                  onChange={(e) =>
                    setPurForm({
                      ...purForm,
                      purchase_reference: e.target.value,
                    })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Supplier *
                </label>
                <select
                  required
                  value={purForm.supplier_id}
                  onChange={(e) =>
                    setPurForm({ ...purForm, supplier_id: e.target.value })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
                >
                  {suppliers.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Battery Product *
                </label>
                <select
                  required
                  value={purForm.battery_product_id}
                  onChange={(e) =>
                    setPurForm({
                      ...purForm,
                      battery_product_id: e.target.value,
                    })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.battery_brands?.name} {p.model_number} ({p.sku})
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Quantity *
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={purForm.quantity}
                    onChange={(e) =>
                      setPurForm({ ...purForm, quantity: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Unit Price (AED) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    min={0}
                    value={purForm.unit_purchase_price}
                    onChange={(e) =>
                      setPurForm({
                        ...purForm,
                        unit_purchase_price: e.target.value,
                      })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={saving}
                className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#101F38] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
              >
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                Create Purchase Order
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
