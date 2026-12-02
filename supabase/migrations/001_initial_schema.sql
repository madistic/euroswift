-- ============================================================================
-- EUROSWIFT – Auto Services Mobile
-- Migration 001: Core Schema, Constraints, Indexes, Triggers & Seed Defaults
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Helper trigger function for updated_at
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- 1. Roles
CREATE TABLE public.roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL CHECK (name IN ('admin', 'warehouse_manager', 'technician')),
  description TEXT
);

INSERT INTO public.roles (name, description) VALUES
  ('admin', 'Full system access across operations, financials, users, and settings'),
  ('warehouse_manager', 'Warehouse, operational inventory, stock transfers, purchase receiving, and stock reports'),
  ('technician', 'Assigned service orders, assigned vehicle, own vehicle stock, and battery installation recording')
ON CONFLICT (name) DO NOTHING;

-- 2. Profiles
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role_id UUID NOT NULL REFERENCES public.roles(id),
  full_name TEXT NOT NULL,
  phone TEXT,
  email TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 3. Customers
CREATE TABLE public.customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  phone TEXT UNIQUE NOT NULL,
  whatsapp TEXT,
  email TEXT,
  emirate TEXT CHECK (emirate IN ('Dubai', 'Sharjah')),
  area TEXT,
  address TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_customers_phone ON public.customers(phone);

CREATE TRIGGER trg_customers_updated_at
  BEFORE UPDATE ON public.customers
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 4. Customer Vehicles
CREATE TABLE public.customer_vehicles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES public.customers(id) ON DELETE CASCADE,
  make TEXT NOT NULL,
  model TEXT NOT NULL,
  year INTEGER CHECK (year IS NULL OR (year >= 1950 AND year <= 2100)),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (customer_id, make, model, year)
);

CREATE INDEX idx_customer_vehicles_customer ON public.customer_vehicles(customer_id);

CREATE TRIGGER trg_customer_vehicles_updated_at
  BEFORE UPDATE ON public.customer_vehicles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 5. Battery Brands
CREATE TABLE public.battery_brands (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_battery_brands_updated_at
  BEFORE UPDATE ON public.battery_brands
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 6. Battery Products (No manual stock column!)
CREATE TABLE public.battery_products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id UUID NOT NULL REFERENCES public.battery_brands(id),
  battery_type TEXT NOT NULL CHECK (battery_type IN ('SMF', 'AGM', 'EFB')),
  ampere_capacity INTEGER NOT NULL CHECK (ampere_capacity > 0),
  model_number TEXT NOT NULL,
  sku TEXT UNIQUE NOT NULL,
  purchase_price NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (purchase_price >= 0),
  selling_price NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (selling_price >= 0),
  warranty_months INTEGER NOT NULL DEFAULT 12 CHECK (warranty_months >= 0),
  description TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_battery_products_brand ON public.battery_products(brand_id);
CREATE INDEX idx_battery_products_type ON public.battery_products(battery_type);

CREATE TRIGGER trg_battery_products_updated_at
  BEFORE UPDATE ON public.battery_products
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 7. Suppliers
CREATE TABLE public.suppliers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  contact_number TEXT,
  email TEXT,
  address TEXT,
  notes TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_suppliers_updated_at
  BEFORE UPDATE ON public.suppliers
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 8. Inventory Locations (Central Warehouse + Service Vehicles)
CREATE TABLE public.inventory_locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  location_type TEXT NOT NULL CHECK (location_type IN ('warehouse', 'vehicle')),
  name TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Seed Central Warehouse location
INSERT INTO public.inventory_locations (location_type, name)
VALUES ('warehouse', 'Central Warehouse')
ON CONFLICT DO NOTHING;

CREATE TRIGGER trg_inventory_locations_updated_at
  BEFORE UPDATE ON public.inventory_locations
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 9. Service Vehicles
CREATE TABLE public.service_vehicles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  location_id UUID UNIQUE NOT NULL REFERENCES public.inventory_locations(id),
  vehicle_name TEXT NOT NULL,
  registration_number TEXT UNIQUE NOT NULL,
  assigned_technician_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  emirate TEXT NOT NULL CHECK (emirate IN ('Dubai', 'Sharjah')),
  status TEXT NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive', 'Under Maintenance')),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_service_vehicles_tech ON public.service_vehicles(assigned_technician_id);

CREATE TRIGGER trg_service_vehicles_updated_at
  BEFORE UPDATE ON public.service_vehicles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 10. Inventory Balances (Synchronized only via transactional RPCs)
CREATE TABLE public.inventory_balances (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  location_id UUID NOT NULL REFERENCES public.inventory_locations(id),
  battery_product_id UUID NOT NULL REFERENCES public.battery_products(id),
  quantity INTEGER NOT NULL DEFAULT 0 CHECK (quantity >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (location_id, battery_product_id)
);

CREATE INDEX idx_inventory_balances_location ON public.inventory_balances(location_id);
CREATE INDEX idx_inventory_balances_product ON public.inventory_balances(battery_product_id);

-- 11. Stock Movements (Immutable Ledger)
CREATE TABLE public.stock_movements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  battery_product_id UUID NOT NULL REFERENCES public.battery_products(id),
  location_id UUID NOT NULL REFERENCES public.inventory_locations(id),
  movement_type TEXT NOT NULL CHECK (
    movement_type IN (
      'PURCHASE_RECEIVED',
      'WAREHOUSE_TO_VEHICLE',
      'BATTERY_INSTALLED',
      'DAMAGED',
      'STOCK_ADJUSTMENT',
      'RETURN',
      'REVERSAL'
    )
  ),
  quantity_delta INTEGER NOT NULL CHECK (quantity_delta <> 0),
  reference_type TEXT,
  reference_id UUID,
  notes TEXT,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_stock_movements_product ON public.stock_movements(battery_product_id);
CREATE INDEX idx_stock_movements_location ON public.stock_movements(location_id);
CREATE INDEX idx_stock_movements_created_at ON public.stock_movements(created_at DESC);

-- 12. Stock Transfers
CREATE TABLE public.stock_transfers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  transfer_number TEXT UNIQUE NOT NULL,
  source_location_id UUID NOT NULL REFERENCES public.inventory_locations(id),
  destination_vehicle_id UUID NOT NULL REFERENCES public.service_vehicles(id),
  battery_product_id UUID NOT NULL REFERENCES public.battery_products(id),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  transfer_date TIMESTAMPTZ NOT NULL DEFAULT now(),
  transferred_by UUID NOT NULL REFERENCES public.profiles(id),
  received_by UUID REFERENCES public.profiles(id),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_stock_transfers_date ON public.stock_transfers(transfer_date DESC);

-- 13. Purchases
CREATE TABLE public.purchases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  purchase_reference TEXT UNIQUE NOT NULL,
  supplier_id UUID NOT NULL REFERENCES public.suppliers(id),
  purchase_date DATE NOT NULL DEFAULT CURRENT_DATE,
  total_amount NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (total_amount >= 0),
  payment_status TEXT NOT NULL DEFAULT 'Pending' CHECK (payment_status IN ('Pending', 'Partial', 'Paid')),
  receive_status TEXT NOT NULL DEFAULT 'Ordered' CHECK (receive_status IN ('Ordered', 'Received', 'Cancelled')),
  received_at TIMESTAMPTZ,
  received_by UUID REFERENCES public.profiles(id),
  notes TEXT,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_purchases_updated_at
  BEFORE UPDATE ON public.purchases
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 14. Purchase Items
CREATE TABLE public.purchase_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  purchase_id UUID NOT NULL REFERENCES public.purchases(id) ON DELETE CASCADE,
  battery_product_id UUID NOT NULL REFERENCES public.battery_products(id),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_purchase_price NUMERIC(12, 2) NOT NULL CHECK (unit_purchase_price >= 0),
  line_total NUMERIC(12, 2) GENERATED ALWAYS AS (quantity * unit_purchase_price) STORED
);

CREATE INDEX idx_purchase_items_purchase ON public.purchase_items(purchase_id);

-- 15. Service Orders
CREATE TABLE public.service_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number TEXT UNIQUE NOT NULL,
  customer_id UUID NOT NULL REFERENCES public.customers(id),
  customer_vehicle_id UUID REFERENCES public.customer_vehicles(id),
  service_type TEXT NOT NULL,
  emirate TEXT NOT NULL CHECK (emirate IN ('Dubai', 'Sharjah')),
  area TEXT,
  address TEXT,
  google_maps_link TEXT,
  preferred_contact_method TEXT,
  requested_battery_brand TEXT,
  requested_battery_type TEXT,
  requested_battery_capacity TEXT,
  assigned_technician_id UUID REFERENCES public.profiles(id),
  assigned_vehicle_id UUID REFERENCES public.service_vehicles(id),
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (
    status IN ('Pending', 'Confirmed', 'Assigned', 'Dispatched', 'In Progress', 'Completed', 'Cancelled')
  ),
  service_amount NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (service_amount >= 0),
  additional_details TEXT,
  source TEXT NOT NULL DEFAULT 'website' CHECK (source IN ('website', 'admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_service_orders_status ON public.service_orders(status);
CREATE INDEX idx_service_orders_emirate ON public.service_orders(emirate);
CREATE INDEX idx_service_orders_tech ON public.service_orders(assigned_technician_id);
CREATE INDEX idx_service_orders_created ON public.service_orders(created_at DESC);

CREATE TRIGGER trg_service_orders_updated_at
  BEFORE UPDATE ON public.service_orders
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 16. Service Status History
CREATE TABLE public.service_status_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_order_id UUID NOT NULL REFERENCES public.service_orders(id) ON DELETE CASCADE,
  previous_status TEXT,
  new_status TEXT NOT NULL,
  changed_by UUID REFERENCES public.profiles(id),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_service_status_history_order ON public.service_status_history(service_order_id);

-- 17. Battery Installations
CREATE TABLE public.battery_installations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_order_id UUID UNIQUE NOT NULL REFERENCES public.service_orders(id),
  customer_id UUID NOT NULL REFERENCES public.customers(id),
  service_vehicle_id UUID NOT NULL REFERENCES public.service_vehicles(id),
  battery_product_id UUID NOT NULL REFERENCES public.battery_products(id),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_selling_price NUMERIC(12, 2) NOT NULL CHECK (unit_selling_price >= 0),
  total_battery_amount NUMERIC(12, 2) GENERATED ALWAYS AS (quantity * unit_selling_price) STORED,
  installation_date TIMESTAMPTZ NOT NULL DEFAULT now(),
  installed_by UUID NOT NULL REFERENCES public.profiles(id),
  is_reversed BOOLEAN NOT NULL DEFAULT false,
  reversed_at TIMESTAMPTZ,
  reversed_by UUID REFERENCES public.profiles(id),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_battery_installations_customer ON public.battery_installations(customer_id);
CREATE INDEX idx_battery_installations_date ON public.battery_installations(installation_date DESC);

-- 18. Warranties
CREATE TABLE public.warranties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  warranty_number TEXT UNIQUE NOT NULL,
  battery_installation_id UUID UNIQUE NOT NULL REFERENCES public.battery_installations(id),
  customer_id UUID NOT NULL REFERENCES public.customers(id),
  battery_product_id UUID NOT NULL REFERENCES public.battery_products(id),
  warranty_months INTEGER NOT NULL CHECK (warranty_months >= 0),
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  status TEXT NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Claimed', 'Expired', 'Void')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_warranties_customer ON public.warranties(customer_id);

-- 19. Public Enquiries (Contact & Battery Enquiry Forms)
CREATE TABLE public.public_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_type TEXT NOT NULL CHECK (enquiry_type IN ('contact', 'battery_enquiry')),
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  vehicle_make TEXT,
  vehicle_model TEXT,
  vehicle_year INTEGER,
  current_battery_type TEXT,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Reviewed', 'Resolved')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_public_enquiries_updated_at
  BEFORE UPDATE ON public.public_enquiries
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 20. Business Settings (Single-row configuration)
CREATE TABLE public.business_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_name TEXT NOT NULL DEFAULT 'EUROSWIFT – Auto Services Mobile',
  logo_url TEXT,
  official_phone TEXT,
  whatsapp_number TEXT,
  business_email TEXT,
  service_locations JSONB NOT NULL DEFAULT '["Dubai", "Sharjah"]'::jsonb,
  availability_text TEXT NOT NULL DEFAULT '24/7 Roadside Assistance',
  default_currency TEXT NOT NULL DEFAULT 'AED',
  default_warranty_months INTEGER NOT NULL DEFAULT 12,
  service_types JSONB NOT NULL DEFAULT '["Battery Replacement", "Tyre Change", "Jump Start Assistance", "Emergency Fuel Delivery", "Locked Car Access Support"]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO public.business_settings (business_name)
SELECT 'EUROSWIFT – Auto Services Mobile'
WHERE NOT EXISTS (SELECT 1 FROM public.business_settings);

CREATE TRIGGER trg_business_settings_updated_at
  BEFORE UPDATE ON public.business_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 21. Audit Logs
CREATE TABLE public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES public.profiles(id),
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id UUID,
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_audit_logs_created_at ON public.audit_logs(created_at DESC);
