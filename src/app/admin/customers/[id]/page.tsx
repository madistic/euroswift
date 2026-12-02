import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/auth/permissions";
import { createClient } from "@/lib/supabase/server";
import { ArrowLeft } from "lucide-react";

export default async function AdminCustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireStaff(["admin"]);
  const { id } = await params;
  const supabase = await createClient();

  const { data: customer } = await supabase
    .from("customers")
    .select("*")
    .eq("id", id)
    .single();

  if (!customer) notFound();

  const [{ data: vehicles }, { data: orders }, { data: warranties }] =
    await Promise.all([
      supabase.from("customer_vehicles").select("*").eq("customer_id", id),
      supabase
        .from("service_orders")
        .select("*")
        .eq("customer_id", id)
        .order("created_at", { ascending: false }),
      supabase
        .from("warranties")
        .select("*, battery_products(model_number, sku)")
        .eq("customer_id", id)
        .order("created_at", { ascending: false }),
    ]);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/customers"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1479D1] hover:underline mb-2"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Customers
        </Link>
        <h1 className="text-2xl font-bold text-[#101F38]">
          {customer.customer_name}
        </h1>
        <p className="text-sm text-slate-600">
          Phone: {customer.phone} &bull; {customer.emirate ?? "—"} {customer.area ?? ""}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <h2 className="text-base font-bold text-[#101F38] mb-3">
            Registered Vehicles
          </h2>
          {(vehicles ?? []).length === 0 ? (
            <p className="text-sm text-slate-500">No vehicles recorded.</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {(vehicles ?? []).map((v) => (
                <li key={v.id} className="border-b border-slate-100 pb-2">
                  {v.make} {v.model} ({v.year ?? "N/A"})
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <h2 className="text-base font-bold text-[#101F38] mb-3">
            Battery Warranties
          </h2>
          {(warranties ?? []).length === 0 ? (
            <p className="text-sm text-slate-500">No warranties issued.</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {(warranties ?? []).map((w: Record<string, unknown>) => (
                <li key={w.id as string} className="border-b border-slate-100 pb-2">
                  <div className="font-mono text-xs font-bold">
                    {String(w.warranty_number)} ({String(w.status)})
                  </div>
                  <div className="text-xs text-slate-500">
                    Valid: {String(w.start_date)} to {String(w.end_date)}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 font-bold text-sm text-[#101F38]">
          Service Order History ({orders?.length ?? 0})
        </div>
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-600">
            <tr>
              <th className="px-4 py-2.5">Order #</th>
              <th className="px-4 py-2.5">Service</th>
              <th className="px-4 py-2.5">Status</th>
              <th className="px-4 py-2.5">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {(orders ?? []).map((o) => (
              <tr key={o.id}>
                <td className="px-4 py-2.5 font-mono text-xs">
                  <Link
                    href={`/admin/services/${o.id}`}
                    className="text-[#1479D1] hover:underline"
                  >
                    {o.order_number}
                  </Link>
                </td>
                <td className="px-4 py-2.5 text-xs">{o.service_type}</td>
                <td className="px-4 py-2.5 text-xs font-semibold">{o.status}</td>
                <td className="px-4 py-2.5 text-xs text-slate-500">
                  {new Date(o.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
