import { NextResponse, type NextRequest } from "next/server";
import { getAuthenticatedStaff } from "@/lib/auth/permissions";
import { createAdminClient } from "@/lib/supabase/admin";
import { z } from "zod";

const updateTechnicianSchema = z.object({
  full_name: z.string().trim().min(2).optional(),
  phone: z.string().trim().optional().or(z.literal("")),
  is_active: z.boolean().optional(),
  vehicle_id: z.string().uuid().nullable().optional().or(z.literal("")),
  new_password: z.string().min(8).optional().or(z.literal("")),
});

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const staff = await getAuthenticatedStaff();
    if (!staff || staff.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { id } = await params;
    const body = await request.json();
    const parsed = updateTechnicianSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const adminSupabase = createAdminClient();

    const profileUpdate: Record<string, unknown> = {};
    if (parsed.data.full_name !== undefined) {
      profileUpdate.full_name = parsed.data.full_name;
    }
    if (parsed.data.phone !== undefined) {
      profileUpdate.phone = parsed.data.phone || null;
    }
    if (parsed.data.is_active !== undefined) {
      profileUpdate.is_active = parsed.data.is_active;
    }

    if (Object.keys(profileUpdate).length > 0) {
      const { error: profErr } = await adminSupabase
        .from("profiles")
        .update(profileUpdate)
        .eq("id", id);
      if (profErr) {
        return NextResponse.json({ error: profErr.message }, { status: 500 });
      }
    }

    if (parsed.data.new_password) {
      const { error: pwErr } = await adminSupabase.auth.admin.updateUserById(
        id,
        { password: parsed.data.new_password }
      );
      if (pwErr) {
        return NextResponse.json({ error: pwErr.message }, { status: 400 });
      }
    }

    if (parsed.data.vehicle_id !== undefined) {
      // Unassign from previous vehicle(s)
      await adminSupabase
        .from("service_vehicles")
        .update({ assigned_technician_id: null })
        .eq("assigned_technician_id", id);

      if (parsed.data.vehicle_id) {
        await adminSupabase
          .from("service_vehicles")
          .update({ assigned_technician_id: id })
          .eq("id", parsed.data.vehicle_id);
      }
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to update technician." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const staff = await getAuthenticatedStaff();
    if (!staff || staff.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { id } = await params;
    if (id === staff.userId) {
      return NextResponse.json(
        { error: "You cannot delete your own account." },
        { status: 400 }
      );
    }

    const adminSupabase = createAdminClient();

    // Check if technician has historical battery installations that must be preserved for audit
    const { count: installCount } = await adminSupabase
      .from("battery_installations")
      .select("id", { count: "exact", head: true })
      .eq("installed_by", id);

    if ((installCount ?? 0) > 0) {
      return NextResponse.json(
        {
          error:
            "This technician has recorded battery installations for audit/warranty history. Disable the technician instead of deleting.",
        },
        { status: 409 }
      );
    }

    // Unassign from vehicles and service orders
    await Promise.all([
      adminSupabase
        .from("service_vehicles")
        .update({ assigned_technician_id: null })
        .eq("assigned_technician_id", id),
      adminSupabase
        .from("service_orders")
        .update({ assigned_technician_id: null })
        .eq("assigned_technician_id", id),
    ]);

    const { error: delErr } = await adminSupabase.auth.admin.deleteUser(id);
    if (delErr) {
      return NextResponse.json({ error: delErr.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete technician." },
      { status: 500 }
    );
  }
}
