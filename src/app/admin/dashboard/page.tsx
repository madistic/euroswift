import { requireStaff } from "@/lib/auth/permissions";
import { createClient } from "@/lib/supabase/server";
import {
  DashboardCharts,
  type DashboardChartData,
} from "@/components/admin/DashboardCharts";
import Link from "next/link";

function getDateRange(preset: string, fromParam?: string, toParam?: string) {
  const now = new Date();
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);

  if (preset === "7d") {
    start.setDate(start.getDate() - 6);
  } else if (preset === "30d") {
    start.setDate(start.getDate() - 29);
  } else if (preset === "month") {
    start.setDate(1);
  } else if (preset === "custom" && fromParam && toParam) {
    return {
      from: new Date(`${fromParam}T00:00:00`).toISOString(),
      to: new Date(`${toParam}T23:59:59`).toISOString(),
    };
  }

  return { from: start.toISOString(), to: end.toISOString() };
}

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string; from?: string; to?: string }>;
}) {
  const staff = await requireStaff();
  const params = await searchParams;
  const range = params.range || "30d";
  const { from, to } = getDateRange(range, params.from, params.to);

  const supabase = await createClient();
  const isAdmin = staff.role === "admin";
  const isTech = staff.role === "technician";

  const [
    { data: balances },
    { data: brands },
    { data: vehicles },
    { data: orders },
    { data: installations },
    { data: purchases },
  ] = await Promise.all([
    supabase
      .from("inventory_balances")
      .select(
        "quantity, inventory_locations(location_type), battery_products(battery_type, battery_brands(name))"
      ),
    supabase.from("battery_brands").select("id").eq("is_active", true),
    supabase.from("service_vehicles").select("id, status"),
    supabase
      .from("service_orders")
      .select("id, status, emirate, service_amount, created_at")
      .gte("created_at", from)
      .lte("created_at", to),
    isAdmin
      ? supabase
          .from("battery_installations")
          .select("total_battery_amount, installation_date, is_reversed")
          .eq("is_reversed", false)
          .gte("installation_date", from)
          .lte("installation_date", to)
      : Promise.resolve({ data: [] }),
    isAdmin
      ? supabase
          .from("purchases")
          .select("total_amount, purchase_date, receive_status")
          .neq("receive_status", "Cancelled")
          .gte("purchase_date", from.slice(0, 10))
          .lte("purchase_date", to.slice(0, 10))
      : Promise.resolve({ data: [] }),
  ]);

  let totalStock = 0;
  let warehouseStock = 0;
  let vehicleStock = 0;
  const brandMap = new Map<string, number>();
  const typeMap = new Map<string, number>();

  for (const row of balances ?? []) {
    const qty = row.quantity || 0;
    totalStock += qty;

    const loc = Array.isArray(row.inventory_locations)
      ? row.inventory_locations[0]
      : row.inventory_locations;
    if (loc?.location_type === "warehouse") warehouseStock += qty;
    else if (loc?.location_type === "vehicle") vehicleStock += qty;

    const prod = Array.isArray(row.battery_products)
      ? row.battery_products[0]
      : row.battery_products;
    if (prod) {
      const bType = prod.battery_type as string;
      typeMap.set(bType, (typeMap.get(bType) ?? 0) + qty);

      const br = Array.isArray(prod.battery_brands)
        ? prod.battery_brands[0]
        : prod.battery_brands;
      const bName = br?.name || "Other";
      brandMap.set(bName, (brandMap.get(bName) ?? 0) + qty);
    }
  }

  const totalVehicles = vehicles?.length ?? 0;
  const activeVehicles =
    vehicles?.filter((v) => v.status === "Active").length ?? 0;
  const inactiveVehicles = totalVehicles - activeVehicles;

  const todayIso = new Date().toISOString().slice(0, 10);
  const todaysOrders =
    orders?.filter((o) => o.created_at.slice(0, 10) === todayIso).length ?? 0;
  const completedServices =
    orders?.filter((o) => o.status === "Completed").length ?? 0;
  const pendingServices =
    orders?.filter((o) => o.status === "Pending").length ?? 0;
  const inProgressServices =
    orders?.filter((o) =>
      ["Confirmed", "Assigned", "Dispatched", "In Progress"].includes(o.status)
    ).length ?? 0;
  const cancelledServices =
    orders?.filter((o) => o.status === "Cancelled").length ?? 0;

  const dubaiCount =
    orders?.filter((o) => o.emirate === "Dubai").length ?? 0;
  const sharjahCount =
    orders?.filter((o) => o.emirate === "Sharjah").length ?? 0;

  const totalBatterySales = (installations ?? []).reduce(
    (sum, i) => sum + Number(i.total_battery_amount || 0),
    0
  );
  const totalServiceRevenue = (orders ?? [])
    .filter((o) => o.status === "Completed")
    .reduce((sum, o) => sum + Number(o.service_amount || 0), 0);
  const totalPurchases = (purchases ?? []).reduce(
    (sum, p) => sum + Number(p.total_amount || 0),
    0
  );

  const monthlyMap = new Map<string, number>();
  for (const inst of installations ?? []) {
    const monthKey = inst.installation_date.slice(0, 7);
    monthlyMap.set(
      monthKey,
      (monthlyMap.get(monthKey) ?? 0) + Number(inst.total_battery_amount || 0)
    );
  }

  const chartData: DashboardChartData = {
    stockByBrand: Array.from(brandMap.entries()).map(([name, quantity]) => ({
      name,
      quantity,
    })),
    stockByType: Array.from(typeMap.entries()).map(([name, quantity]) => ({
      name,
      quantity,
    })),
    emirateServices: [
      { name: "Dubai", count: dubaiCount },
      { name: "Sharjah", count: sharjahCount },
    ],
    monthlySales: Array.from(monthlyMap.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, amount]) => ({ month, amount })),
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#101F38]">
            Business Overview Dashboard
          </h1>
          <p className="text-sm text-slate-500">
            Real-time operational metrics from Supabase
          </p>
        </div>

        {/* Date Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "today", label: "Today" },
            { id: "7d", label: "Last 7 Days" },
            { id: "30d", label: "Last 30 Days" },
            { id: "month", label: "This Month" },
          ].map((f) => (
            <Link
              key={f.id}
              href={`/admin/dashboard?range=${f.id}`}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold border transition-colors ${
                range === f.id
                  ? "bg-[#101F38] text-white border-[#101F38]"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {f.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Inventory & Vehicle Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatCard label="Total Batteries" value={totalStock} />
        {!isTech && <StatCard label="Warehouse Stock" value={warehouseStock} />}
        <StatCard label="Vehicle Stock" value={vehicleStock} />
        <StatCard label="Battery Brands" value={brands?.length ?? 0} />
        <StatCard label="Active Vehicles" value={activeVehicles} />
        <StatCard label="Inactive / Maint." value={inactiveVehicles} />
      </div>

      {/* Service Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <StatCard label="Today's Orders" value={todaysOrders} accent="blue" />
        <StatCard label="Pending" value={pendingServices} accent="orange" />
        <StatCard label="In Progress" value={inProgressServices} />
        <StatCard label="Completed" value={completedServices} />
        <StatCard label="Cancelled" value={cancelledServices} />
      </div>

      {/* Financial Stats (Admin only) */}
      {isAdmin && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard
            label="Battery Sales (Range)"
            value={`AED ${totalBatterySales.toFixed(2)}`}
          />
          <StatCard
            label="Service Fees (Completed)"
            value={`AED ${totalServiceRevenue.toFixed(2)}`}
          />
          <StatCard
            label="Purchases (Range)"
            value={`AED ${totalPurchases.toFixed(2)}`}
          />
        </div>
      )}

      <DashboardCharts data={chartData} showFinancials={isAdmin} />
    </div>
  );
}

function StatCard({
  label,
  value,
  accent,
}: {
  label: string;
  value: string | number;
  accent?: "blue" | "orange";
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="text-xs font-medium text-slate-500 mb-1">{label}</div>
      <div
        className={`text-xl font-bold ${
          accent === "blue"
            ? "text-[#1479D1]"
            : accent === "orange"
              ? "text-[#F49A17]"
              : "text-[#101F38]"
        }`}
      >
        {value}
      </div>
    </div>
  );
}
