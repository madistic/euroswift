import Link from "next/link";
import { requireStaff } from "@/lib/auth/permissions";
import { createClient } from "@/lib/supabase/server";

export default async function AdminCustomersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  await requireStaff(["admin"]);
  const params = await searchParams;
  const q = params.q?.trim() ?? "";

  const supabase = await createClient();
  let query = supabase
    .from("customers")
    .select("*, service_orders(id)")
    .order("created_at", { ascending: false })
    .limit(100);

  if (q) {
    query = query.or(`customer_name.ilike.%${q}%,phone.ilike.%${q}%`);
  }

  const { data: customers } = await query;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#101F38]">
            Customer Directory
          </h1>
          <p className="text-sm text-slate-500">
            Centralized customer profiles deduplicated by phone number.
          </p>
        </div>
        <form className="flex gap-2">
          <input
            type="text"
            name="q"
            defaultValue={q}
            placeholder="Search name or phone..."
            className="rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
          />
          <button
            type="submit"
            className="rounded-md bg-[#101F38] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
          >
            Search
          </button>
        </form>
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-600">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Total Orders</th>
              <th className="px-4 py-3 text-right">Profile</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {(customers ?? []).length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                  No customers found.
                </td>
              </tr>
            ) : (
              (customers ?? []).map((c: Record<string, unknown>) => (
                <tr key={c.id as string} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-medium text-[#101F38]">
                    {String(c.customer_name)}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">
                    {String(c.phone)}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600">
                    {String(c.emirate ?? "—")} {c.area ? `· ${c.area}` : ""}
                  </td>
                  <td className="px-4 py-3 font-semibold">
                    {Array.isArray(c.service_orders) ? c.service_orders.length : 0}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/customers/${c.id}`}
                      className="text-xs font-semibold text-[#1479D1] hover:underline"
                    >
                      View Profile
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
