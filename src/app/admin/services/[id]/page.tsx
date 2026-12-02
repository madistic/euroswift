import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/auth/permissions";
import { createClient } from "@/lib/supabase/server";
import { ServiceOrderDetailClient } from "@/components/admin/ServiceOrderDetailClient";
import { ArrowLeft } from "lucide-react";
import type { Profile, ServiceOrder, ServiceVehicle } from "@/types/database";

export default async function AdminServiceOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const staff = await requireStaff(["admin", "technician"]);
  const { id } = await params;
  const supabase = await createClient();

  const { data: order } = await supabase
    .from("service_orders")
    .select(
      "*, customers(*), customer_vehicles(*), assigned_vehicle:service_vehicles(id, vehicle_name, registration_number, location_id)"
    )
    .eq("id", id)
    .single();

  if (!order) notFound();

  const vehicleLocId = order.assigned_vehicle?.location_id;

  const [
    { data: technicians },
    { data: vehicles },
    { data: vehicleStock },
    { data: installation },
  ] = await Promise.all([
    staff.role === "admin"
      ? supabase
          .from("profiles")
          .select("id, full_name, roles!inner(name)")
          .eq("roles.name", "technician")
          .eq("is_active", true)
      : Promise.resolve({ data: [] }),
    staff.role === "admin"
      ? supabase
          .from("service_vehicles")
          .select("id, vehicle_name, registration_number")
          .eq("status", "Active")
      : Promise.resolve({ data: [] }),
    vehicleLocId
      ? supabase
          .from("inventory_balances")
          .select(
            "battery_product_id, quantity, battery_products(model_number, sku, selling_price, battery_brands(name))"
          )
          .eq("location_id", vehicleLocId)
      : Promise.resolve({ data: [] }),
    supabase
      .from("battery_installations")
      .select(
        "id, quantity, unit_selling_price, total_battery_amount, installation_date, is_reversed, battery_products(model_number, sku), warranties(warranty_number, end_date, status)"
      )
      .eq("service_order_id", id)
      .maybeSingle(),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/services"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1479D1] hover:underline mb-2"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Service Orders
        </Link>
        <h1 className="text-2xl font-bold text-[#101F38]">
          Order {order.order_number} &mdash; {order.service_type}
        </h1>
        <p className="text-sm text-slate-600">
          Customer: {order.customers?.customer_name} ({order.customers?.phone}) &bull;{" "}
          {order.emirate}, {order.area} &bull; {order.address}
        </p>
        {order.customer_vehicles && (
          <p className="text-xs text-slate-500 mt-1">
            Vehicle: {order.customer_vehicles.make}{" "}
            {order.customer_vehicles.model} ({order.customer_vehicles.year})
          </p>
        )}
      </div>

      <ServiceOrderDetailClient
        order={order as ServiceOrder}
        technicians={(technicians ?? []) as Pick<Profile, "id" | "full_name">[]}
        vehicles={
          (vehicles ?? []) as Pick<
            ServiceVehicle,
            "id" | "vehicle_name" | "registration_number"
          >[]
        }
        vehicleStock={(vehicleStock ?? []) as unknown as Parameters<typeof ServiceOrderDetailClient>[0]["vehicleStock"]}
        installation={installation as unknown as Parameters<typeof ServiceOrderDetailClient>[0]["installation"]}
        isAdmin={staff.role === "admin"}
      />
    </div>
  );
}
