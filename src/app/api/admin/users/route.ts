import { NextResponse, type NextRequest } from "next/server";
import { getAuthenticatedStaff } from "@/lib/auth/permissions";
import { createAdminClient } from "@/lib/supabase/admin";
import { z } from "zod";

const createUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8, "Password must be at least 8 characters"),
  full_name: z.string().trim().min(2),
  phone: z.string().trim().optional(),
  role_id: z.string().uuid(),
});

export async function POST(request: NextRequest) {
  try {
    const staff = await getAuthenticatedStaff();
    if (!staff || staff.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const parsed = createUserSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const adminSupabase = createAdminClient();
    const { data: created, error: authErr } =
      await adminSupabase.auth.admin.createUser({
        email: parsed.data.email,
        password: parsed.data.password,
        email_confirm: true,
      });

    if (authErr || !created.user) {
      return NextResponse.json(
        { error: authErr?.message ?? "Failed to create auth user." },
        { status: 400 }
      );
    }

    const { error: profErr } = await adminSupabase.from("profiles").insert({
      id: created.user.id,
      role_id: parsed.data.role_id,
      full_name: parsed.data.full_name,
      phone: parsed.data.phone || null,
      email: parsed.data.email,
      is_active: true,
    });

    if (profErr) {
      return NextResponse.json({ error: profErr.message }, { status: 500 });
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create user." },
      { status: 500 }
    );
  }
}
