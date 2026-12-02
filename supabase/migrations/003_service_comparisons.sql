-- ============================================================================
-- EUROSWIFT – Auto Services Mobile
-- Migration 003: Service Before & After Image Comparisons
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.service_comparisons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_slug TEXT UNIQUE NOT NULL,
  service_title TEXT NOT NULL,
  before_image_url TEXT,
  after_image_url TEXT,
  before_focal_position TEXT NOT NULL DEFAULT 'center center',
  after_focal_position TEXT NOT NULL DEFAULT 'center center',
  comparison_title TEXT,
  description TEXT,
  alt_text TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_service_comparisons_updated_at
  BEFORE UPDATE ON public.service_comparisons
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.service_comparisons ENABLE ROW LEVEL SECURITY;

-- Public visitors can read ONLY published comparisons with both URLs configured
CREATE POLICY "Public can read published service_comparisons"
  ON public.service_comparisons
  FOR SELECT
  USING (
    is_published = true
    AND before_image_url IS NOT NULL
    AND after_image_url IS NOT NULL
  );

-- Admin manages all service_comparisons
CREATE POLICY "Admin manages service_comparisons"
  ON public.service_comparisons
  FOR ALL
  USING (public.current_user_role() = 'admin')
  WITH CHECK (public.current_user_role() = 'admin');

-- Seed the 5 core EuroSwift services (unpublished, no default images)
INSERT INTO public.service_comparisons (service_slug, service_title, display_order, is_published)
VALUES
  ('battery-replacement', 'Battery Replacement', 1, false),
  ('tyre-change', 'Tyre Change', 2, false),
  ('jump-start-assistance', 'Jump Start Assistance', 3, false),
  ('emergency-fuel-delivery', 'Emergency Fuel Delivery', 4, false),
  ('locked-car-access-support', 'Locked Car Access Support', 5, false)
ON CONFLICT (service_slug) DO NOTHING;
