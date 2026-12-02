import { createClient } from "@/lib/supabase/server";
import type { ServiceComparison } from "@/types/database";
import { normalizeImageUrl } from "@/lib/image-url";

export async function getPublishedComparisons(): Promise<ServiceComparison[]> {
  try {
    if (
      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
      !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ) {
      return [];
    }

    const supabase = await createClient();
    const { data, error } = await supabase
      .from("service_comparisons")
      .select("*")
      .eq("is_published", true)
      .not("before_image_url", "is", null)
      .not("after_image_url", "is", null)
      .order("display_order", { ascending: true });

    if (error || !data) return [];

    return (data as ServiceComparison[]).filter(
      (item) =>
        normalizeImageUrl(item.before_image_url).valid &&
        normalizeImageUrl(item.after_image_url).valid
    );
  } catch {
    return [];
  }
}

export async function getPublishedComparisonBySlug(
  slug: string
): Promise<ServiceComparison | null> {
  try {
    if (
      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
      !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ) {
      return null;
    }

    const supabase = await createClient();
    const { data, error } = await supabase
      .from("service_comparisons")
      .select("*")
      .eq("service_slug", slug)
      .eq("is_published", true)
      .not("before_image_url", "is", null)
      .not("after_image_url", "is", null)
      .maybeSingle();

    if (error || !data) return null;

    const item = data as ServiceComparison;
    if (
      !normalizeImageUrl(item.before_image_url).valid ||
      !normalizeImageUrl(item.after_image_url).valid
    ) {
      return null;
    }

    return item;
  } catch {
    return null;
  }
}
