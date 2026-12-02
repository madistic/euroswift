import { NextResponse, type NextRequest } from "next/server";
import { contactFormSchema } from "@/lib/validators/public";
import { createAdminClient } from "@/lib/supabase/admin";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";
    const rate = checkRateLimit(`contact:${ip}`, 8, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again shortly." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const supabase = createAdminClient();

    const { error } = await supabase.from("public_enquiries").insert({
      enquiry_type: "contact",
      customer_name: d.customer_name,
      phone: d.phone,
      email: d.email || null,
      message: d.message,
    });

    if (error) {
      return NextResponse.json(
        { error: "Failed to submit contact message." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Your message has been received." },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
