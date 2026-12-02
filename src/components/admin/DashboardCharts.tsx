"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";

const COLORS = ["#101F38", "#1479D1", "#F49A17", "#16A34A", "#64748B"];

export interface DashboardChartData {
  stockByBrand: { name: string; quantity: number }[];
  stockByType: { name: string; quantity: number }[];
  emirateServices: { name: string; count: number }[];
  monthlySales: { month: string; amount: number }[];
}

export function DashboardCharts({
  data,
  showFinancials,
}: {
  data: DashboardChartData;
  showFinancials: boolean;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <h3 className="text-sm font-bold text-[#101F38] mb-4">
          Stock by Battery Brand
        </h3>
        <div className="h-64">
          {data.stockByBrand.length === 0 ? (
            <EmptyChart message="No stock records yet" />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.stockByBrand}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="quantity" fill="#1479D1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <h3 className="text-sm font-bold text-[#101F38] mb-4">
          Stock by Battery Type
        </h3>
        <div className="h-64">
          {data.stockByType.length === 0 ? (
            <EmptyChart message="No stock records yet" />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.stockByType}
                  dataKey="quantity"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={85}
                  label
                >
                  {data.stockByType.map((_, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <h3 className="text-sm font-bold text-[#101F38] mb-4">
          Dubai vs Sharjah Services
        </h3>
        <div className="h-64">
          {data.emirateServices.every((e) => e.count === 0) ? (
            <EmptyChart message="No service orders in selected range" />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.emirateServices}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#F49A17" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {showFinancials && (
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-bold text-[#101F38] mb-4">
            Monthly Battery Sales (AED)
          </h3>
          <div className="h-64">
            {data.monthlySales.length === 0 ? (
              <EmptyChart message="No battery sales recorded yet" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.monthlySales}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="amount"
                    stroke="#101F38"
                    strokeWidth={2}
                    dot={{ fill: "#F49A17", r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function EmptyChart({ message }: { message: string }) {
  return (
    <div className="h-full flex items-center justify-center text-xs text-slate-400">
      {message}
    </div>
  );
}
