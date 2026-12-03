import { NextResponse, type NextRequest } from "next/server";
import { getAuthenticatedStaff } from "@/lib/auth/permissions";
import { createAdminClient } from "@/lib/supabase/admin";
import { z } from "zod";

const createTechnicianSchema = z.object({
  full_name: z.string().trim().min(2, "Full name is required"),
  email: z.string().trim().email("Valid email is required"),
  phone: z.string().trim().optional().or(z.literal("")),
  password: z.string().min(8, "Password must be at least 8 characters"),
  vehicle_id: z.string().uuid().optional().or(z.literal("")),
});

export async function POST(request: NextRequest) {
  try {
    const staff = await getAuthenticatedStaff();
    if (!staff || staff.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const parsed = createTechnicianSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const adminSupabase = createAdminClient();
    const { data: techRole, error: roleErr } = await adminSupabase
      .from("roles")
      .select("id")
      .eq("name", "technician")
      .single();

    if (roleErr || !techRole) {
      return NextResponse.json(
        { error: "Technician role not found in database." },
        { status: 500 }
      );
    }

    const { data: created, error: authErr } =
      await adminSupabase.auth.admin.createUser({
        email: parsed.data.email,
        password: parsed.data.password,
        email_confirm: true,
      });

    if (authErr || !created.user) {
      return NextResponse.json(
        { error: authErr?.message ?? "Failed to create technician account." },
        { status: 400 }
      );
    }

    const { error: profErr } = await adminSupabase.from("profiles").insert({
      id: created.user.id,
      role_id: techRole.id,
      full_name: parsed.data.full_name,
      phone: parsed.data.phone || null,
      email: parsed.data.email,
      is_active: true,
    });

    if (profErr) {
      await adminSupabase.auth.admin.deleteUser(created.user.id);
      return NextResponse.json({ error: profErr.message }, { status: 500 });
    }

    if (parsed.data.vehicle_id) {
      await adminSupabase
        .from("service_vehicles")
        .update({ assigned_technician_id: created.user.id })
        .eq("id", parsed.data.vehicle_id);
    }

    return NextResponse.json(
      { success: true, id: created.user.id },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to create technician." },
      { status: 500 }
    );
  }
}
