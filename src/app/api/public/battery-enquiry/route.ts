import { NextResponse, type NextRequest } from "next/server";
import { batteryEnquirySchema } from "@/lib/validators/public";
import { createAdminClient } from "@/lib/supabase/admin";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";
    const rate = checkRateLimit(`battery-enquiry:${ip}`, 8, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again shortly." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = batteryEnquirySchema.safeParse(body);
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
      enquiry_type: "battery_enquiry",
      customer_name: d.customer_name,
      phone: d.phone,
      vehicle_make: d.vehicle_make,
      vehicle_model: d.vehicle_model,
      vehicle_year: d.vehicle_year,
      current_battery_type: d.current_battery_type || null,
      message: d.required_battery_info,
    });

    if (error) {
      return NextResponse.json(
        { error: "Failed to submit battery enquiry." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Battery enquiry submitted successfully." },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
