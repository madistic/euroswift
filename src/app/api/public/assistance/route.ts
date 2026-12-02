import { NextResponse, type NextRequest } from "next/server";
import { assistanceRequestSchema } from "@/lib/validators/public";
import { createAdminClient } from "@/lib/supabase/admin";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";
    const rate = checkRateLimit(`assistance:${ip}`, 8, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute before trying again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = assistanceRequestSchema.safeParse(body);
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

    const { data: orderNumber, error } = await supabase.rpc(
      "submit_public_assistance_request",
      {
        p_customer_name: d.customer_name,
        p_phone: d.phone,
        p_whatsapp: d.whatsapp || "",
        p_service_type: d.service_type,
        p_emirate: d.emirate,
        p_area: d.area,
        p_address: d.address,
        p_google_maps_link: d.google_maps_link || "",
        p_vehicle_make: d.vehicle_make,
        p_vehicle_model: d.vehicle_model,
        p_vehicle_year: d.vehicle_year,
        p_additional_details: d.additional_details || "",
        p_preferred_contact_method: d.preferred_contact_method,
        p_requested_battery_brand:
          d.service_type === "Battery Replacement"
            ? d.requested_battery_brand || null
            : null,
        p_requested_battery_type:
          d.service_type === "Battery Replacement"
            ? d.requested_battery_type || null
            : null,
        p_requested_battery_capacity:
          d.service_type === "Battery Replacement"
            ? d.requested_battery_capacity || null
            : null,
      }
    );

    if (error) {
      return NextResponse.json(
        { error: "Unable to submit assistance request. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        orderNumber,
        message: "Assistance request submitted successfully.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
