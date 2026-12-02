import { createClient } from "@/lib/supabase/server";
import type { BatteryBrand, BusinessSettings } from "@/types/database";

const DEFAULT_SETTINGS: BusinessSettings = {
  id: "default",
  business_name: "EUROSWIFT – Auto Services Mobile",
  logo_url: null,
  official_phone: null,
  whatsapp_number: null,
  business_email: null,
  service_locations: ["Dubai", "Sharjah"],
  availability_text: "24/7 Roadside Assistance",
  default_currency: "AED",
  default_warranty_months: 12,
  service_types: [
    "Battery Replacement",
    "Tyre Change",
    "Jump Start Assistance",
    "Emergency Fuel Delivery",
    "Locked Car Access Support",
  ],
  updated_at: new Date().toISOString(),
};

export async function getPublicBusinessSettings(): Promise<BusinessSettings> {
  try {
    if (
      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
      !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ) {
      return DEFAULT_SETTINGS;
    }

    const supabase = await createClient();
    const { data, error } = await supabase
      .from("business_settings")
      .select("*")
      .limit(1)
      .maybeSingle();

    if (error || !data) {
      return DEFAULT_SETTINGS;
    }

    return data as BusinessSettings;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function getActiveBatteryBrands(): Promise<BatteryBrand[]> {
  try {
    if (
      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
      !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ) {
      return [];
    }

    const supabase = await createClient();
    const { data, error } = await supabase
      .from("battery_brands")
      .select("*")
      .eq("is_active", true)
      .order("name", { ascending: true });

    if (error || !data) {
      return [];
    }

    return data as BatteryBrand[];
  } catch {
    return [];
  }
}
