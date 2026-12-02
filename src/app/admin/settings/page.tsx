import { requireStaff } from "@/lib/auth/permissions";
import { createClient } from "@/lib/supabase/server";
import { SettingsClient } from "@/components/admin/SettingsClient";
import type { BatteryBrand, BusinessSettings } from "@/types/database";

export default async function AdminSettingsPage() {
  await requireStaff(["admin"]);
  const supabase = await createClient();

  const [{ data: settings }, { data: brands }] = await Promise.all([
    supabase.from("business_settings").select("*").limit(1).single(),
    supabase.from("battery_brands").select("*").order("name"),
  ]);

  return (
    <SettingsClient
      settings={settings as BusinessSettings}
      brands={(brands ?? []) as BatteryBrand[]}
    />
  );
}
