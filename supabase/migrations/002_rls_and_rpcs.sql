-- ============================================================================
-- EUROSWIFT – Auto Services Mobile
-- Migration 002: Row Level Security (RLS) & Transactional RPC Functions
-- ============================================================================

-- Helper: Get current authenticated user's active role
CREATE OR REPLACE FUNCTION public.current_user_role()
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT r.name
  FROM public.profiles p
  JOIN public.roles r ON r.id = p.role_id
  WHERE p.id = auth.uid()
    AND p.is_active = true
  LIMIT 1;
$$;

-- Enable RLS on all tables
ALTER TABLE public.roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.battery_brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.battery_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.suppliers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory_locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory_balances ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stock_movements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stock_transfers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.purchases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.purchase_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.battery_installations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.warranties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.public_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.business_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- RLS POLICIES
-- ============================================================================

-- roles
CREATE POLICY "Staff can read roles" ON public.roles
  FOR SELECT USING (public.current_user_role() IS NOT NULL);

-- profiles
CREATE POLICY "Users can read own profile" ON public.profiles
  FOR SELECT USING (id = auth.uid() OR public.current_user_role() = 'admin');
CREATE POLICY "Admin manages profiles" ON public.profiles
  FOR ALL USING (public.current_user_role() = 'admin')
  WITH CHECK (public.current_user_role() = 'admin');

-- business_settings (publicly readable for contact details/brands, admin writable)
CREATE POLICY "Public can read business_settings" ON public.business_settings
  FOR SELECT USING (true);
CREATE POLICY "Admin manages business_settings" ON public.business_settings
  FOR ALL USING (public.current_user_role() = 'admin')
  WITH CHECK (public.current_user_role() = 'admin');

-- battery_brands (publicly readable active brands for /battery-solutions & form)
CREATE POLICY "Public can read active battery_brands" ON public.battery_brands
  FOR SELECT USING (is_active = true OR public.current_user_role() IS NOT NULL);
CREATE POLICY "Admin & Warehouse can manage battery_brands" ON public.battery_brands
  FOR ALL USING (public.current_user_role() IN ('admin', 'warehouse_manager'))
  WITH CHECK (public.current_user_role() IN ('admin', 'warehouse_manager'));

-- battery_products (staff only; technicians cannot read purchase_price via view/API, RLS allows select for operations)
CREATE POLICY "Staff can read battery_products" ON public.battery_products
  FOR SELECT USING (public.current_user_role() IN ('admin', 'warehouse_manager', 'technician'));
CREATE POLICY "Admin & Warehouse manage battery_products" ON public.battery_products
  FOR ALL USING (public.current_user_role() IN ('admin', 'warehouse_manager'))
  WITH CHECK (public.current_user_role() IN ('admin', 'warehouse_manager'));

-- suppliers
CREATE POLICY "Admin & Warehouse manage suppliers" ON public.suppliers
  FOR ALL USING (public.current_user_role() IN ('admin', 'warehouse_manager'))
  WITH CHECK (public.current_user_role() IN ('admin', 'warehouse_manager'));

-- inventory_locations
CREATE POLICY "Staff can read inventory_locations" ON public.inventory_locations
  FOR SELECT USING (public.current_user_role() IN ('admin', 'warehouse_manager', 'technician'));
CREATE POLICY "Admin & Warehouse manage inventory_locations" ON public.inventory_locations
  FOR ALL USING (public.current_user_role() IN ('admin', 'warehouse_manager'))
  WITH CHECK (public.current_user_role() IN ('admin', 'warehouse_manager'));

-- service_vehicles
CREATE POLICY "Admin & Warehouse manage service_vehicles" ON public.service_vehicles
  FOR ALL USING (public.current_user_role() IN ('admin', 'warehouse_manager'))
  WITH CHECK (public.current_user_role() IN ('admin', 'warehouse_manager'));
CREATE POLICY "Technician reads own assigned vehicle" ON public.service_vehicles
  FOR SELECT USING (
    public.current_user_role() = 'technician'
    AND assigned_technician_id = auth.uid()
  );

-- inventory_balances (read-only via RLS; writes only via SECURITY DEFINER RPCs)
CREATE POLICY "Admin & Warehouse read all balances" ON public.inventory_balances
  FOR SELECT USING (public.current_user_role() IN ('admin', 'warehouse_manager'));
CREATE POLICY "Technician reads own vehicle balances" ON public.inventory_balances
  FOR SELECT USING (
    public.current_user_role() = 'technician'
    AND location_id IN (
      SELECT location_id FROM public.service_vehicles WHERE assigned_technician_id = auth.uid()
    )
  );

-- stock_movements (immutable ledger; reads scoped by role)
CREATE POLICY "Admin & Warehouse read all movements" ON public.stock_movements
  FOR SELECT USING (public.current_user_role() IN ('admin', 'warehouse_manager'));
CREATE POLICY "Technician reads own vehicle movements" ON public.stock_movements
  FOR SELECT USING (
    public.current_user_role() = 'technician'
    AND location_id IN (
      SELECT location_id FROM public.service_vehicles WHERE assigned_technician_id = auth.uid()
    )
  );

-- stock_transfers
CREATE POLICY "Admin & Warehouse read/create transfers" ON public.stock_transfers
  FOR SELECT USING (public.current_user_role() IN ('admin', 'warehouse_manager'));

-- purchases & purchase_items
CREATE POLICY "Admin manages purchases" ON public.purchases
  FOR ALL USING (public.current_user_role() = 'admin')
  WITH CHECK (public.current_user_role() = 'admin');
CREATE POLICY "Warehouse reads purchases for receiving" ON public.purchases
  FOR SELECT USING (public.current_user_role() = 'warehouse_manager');
CREATE POLICY "Admin manages purchase_items" ON public.purchase_items
  FOR ALL USING (public.current_user_role() = 'admin')
  WITH CHECK (public.current_user_role() = 'admin');
CREATE POLICY "Warehouse reads purchase_items" ON public.purchase_items
  FOR SELECT USING (public.current_user_role() = 'warehouse_manager');

-- customers & customer_vehicles
CREATE POLICY "Admin manages customers" ON public.customers
  FOR ALL USING (public.current_user_role() = 'admin')
  WITH CHECK (public.current_user_role() = 'admin');
CREATE POLICY "Technician reads customers of assigned orders" ON public.customers
  FOR SELECT USING (
    public.current_user_role() = 'technician'
    AND id IN (
      SELECT customer_id FROM public.service_orders WHERE assigned_technician_id = auth.uid()
    )
  );

CREATE POLICY "Admin manages customer_vehicles" ON public.customer_vehicles
  FOR ALL USING (public.current_user_role() = 'admin')
  WITH CHECK (public.current_user_role() = 'admin');
CREATE POLICY "Technician reads vehicles of assigned orders" ON public.customer_vehicles
  FOR SELECT USING (
    public.current_user_role() = 'technician'
    AND id IN (
      SELECT customer_vehicle_id FROM public.service_orders WHERE assigned_technician_id = auth.uid()
    )
  );

-- service_orders & service_status_history
CREATE POLICY "Admin manages service_orders" ON public.service_orders
  FOR ALL USING (public.current_user_role() = 'admin')
  WITH CHECK (public.current_user_role() = 'admin');
CREATE POLICY "Technician reads assigned service_orders" ON public.service_orders
  FOR SELECT USING (
    public.current_user_role() = 'technician'
    AND assigned_technician_id = auth.uid()
  );
CREATE POLICY "Technician updates assigned service_orders" ON public.service_orders
  FOR UPDATE USING (
    public.current_user_role() = 'technician'
    AND assigned_technician_id = auth.uid()
  )
  WITH CHECK (
    public.current_user_role() = 'technician'
    AND assigned_technician_id = auth.uid()
  );

CREATE POLICY "Admin manages service_status_history" ON public.service_status_history
  FOR ALL USING (public.current_user_role() = 'admin')
  WITH CHECK (public.current_user_role() = 'admin');
CREATE POLICY "Technician reads/inserts status history on assigned orders" ON public.service_status_history
  FOR SELECT USING (
    public.current_user_role() = 'technician'
    AND service_order_id IN (
      SELECT id FROM public.service_orders WHERE assigned_technician_id = auth.uid()
    )
  );

-- battery_installations & warranties
CREATE POLICY "Admin reads/manages battery_installations" ON public.battery_installations
  FOR SELECT USING (public.current_user_role() = 'admin');
CREATE POLICY "Technician reads own battery_installations" ON public.battery_installations
  FOR SELECT USING (
    public.current_user_role() = 'technician'
    AND installed_by = auth.uid()
  );

CREATE POLICY "Admin manages warranties" ON public.warranties
  FOR ALL USING (public.current_user_role() = 'admin')
  WITH CHECK (public.current_user_role() = 'admin');
CREATE POLICY "Technician reads warranties of own installations" ON public.warranties
  FOR SELECT USING (
    public.current_user_role() = 'technician'
    AND battery_installation_id IN (
      SELECT id FROM public.battery_installations WHERE installed_by = auth.uid()
    )
  );

-- public_enquiries & audit_logs
CREATE POLICY "Admin manages public_enquiries" ON public.public_enquiries
  FOR ALL USING (public.current_user_role() = 'admin')
  WITH CHECK (public.current_user_role() = 'admin');
CREATE POLICY "Admin reads audit_logs" ON public.audit_logs
  FOR SELECT USING (public.current_user_role() = 'admin');

-- ============================================================================
-- TRANSACTIONAL RPC FUNCTIONS (ATOMIC INVENTORY & ORDER WORKFLOWS)
-- ============================================================================

-- 1. Public Assistance Request Submission (creates/matches customer + order)
CREATE OR REPLACE FUNCTION public.submit_public_assistance_request(
  p_customer_name TEXT,
  p_phone TEXT,
  p_whatsapp TEXT,
  p_service_type TEXT,
  p_emirate TEXT,
  p_area TEXT,
  p_address TEXT,
  p_google_maps_link TEXT,
  p_vehicle_make TEXT,
  p_vehicle_model TEXT,
  p_vehicle_year INTEGER,
  p_additional_details TEXT,
  p_preferred_contact_method TEXT,
  p_requested_battery_brand TEXT DEFAULT NULL,
  p_requested_battery_type TEXT DEFAULT NULL,
  p_requested_battery_capacity TEXT DEFAULT NULL
)
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_clean_phone TEXT;
  v_customer_id UUID;
  v_vehicle_id UUID;
  v_order_number TEXT;
  v_order_id UUID;
BEGIN
  v_clean_phone := regexp_replace(trim(p_phone), '[^0-9+]', '', 'g');
  IF length(v_clean_phone) < 7 THEN
    RAISE EXCEPTION 'Invalid phone number';
  END IF;

  INSERT INTO public.customers (customer_name, phone, whatsapp, emirate, area, address)
  VALUES (trim(p_customer_name), v_clean_phone, NULLIF(trim(p_whatsapp), ''), p_emirate, p_area, p_address)
  ON CONFLICT (phone) DO UPDATE SET
    customer_name = COALESCE(NULLIF(trim(EXCLUDED.customer_name), ''), public.customers.customer_name),
    whatsapp = COALESCE(EXCLUDED.whatsapp, public.customers.whatsapp),
    emirate = COALESCE(EXCLUDED.emirate, public.customers.emirate),
    area = COALESCE(EXCLUDED.area, public.customers.area),
    address = COALESCE(EXCLUDED.address, public.customers.address)
  RETURNING id INTO v_customer_id;

  IF NULLIF(trim(p_vehicle_make), '') IS NOT NULL AND NULLIF(trim(p_vehicle_model), '') IS NOT NULL THEN
    INSERT INTO public.customer_vehicles (customer_id, make, model, year)
    VALUES (v_customer_id, trim(p_vehicle_make), trim(p_vehicle_model), p_vehicle_year)
    ON CONFLICT (customer_id, make, model, year) DO UPDATE SET updated_at = now()
    RETURNING id INTO v_vehicle_id;
  END IF;

  v_order_number := 'ES-' || to_char(now(), 'YYYYMMDD') || '-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 5));

  INSERT INTO public.service_orders (
    order_number, customer_id, customer_vehicle_id, service_type,
    emirate, area, address, google_maps_link, preferred_contact_method,
    requested_battery_brand, requested_battery_type, requested_battery_capacity,
    status, additional_details, source
  ) VALUES (
    v_order_number, v_customer_id, v_vehicle_id, p_service_type,
    p_emirate, p_area, p_address, p_google_maps_link, p_preferred_contact_method,
    p_requested_battery_brand, p_requested_battery_type, p_requested_battery_capacity,
    'Pending', p_additional_details, 'website'
  ) RETURNING id INTO v_order_id;

  INSERT INTO public.service_status_history (service_order_id, previous_status, new_status, notes)
  VALUES (v_order_id, NULL, 'Pending', 'Submitted via public website');

  RETURN v_order_number;
END;
$$;

-- 2. Receive Purchase Order into Central Warehouse (Idempotent)
CREATE OR REPLACE FUNCTION public.receive_purchase_order(p_purchase_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_role TEXT;
  v_purchase RECORD;
  v_warehouse_id UUID;
  v_item RECORD;
BEGIN
  v_role := public.current_user_role();
  IF v_role NOT IN ('admin', 'warehouse_manager') THEN
    RAISE EXCEPTION 'Unauthorized to receive purchases';
  END IF;

  SELECT * INTO v_purchase FROM public.purchases WHERE id = p_purchase_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Purchase order not found';
  END IF;
  IF v_purchase.receive_status = 'Received' THEN
    RAISE EXCEPTION 'Purchase order already received';
  END IF;
  IF v_purchase.receive_status = 'Cancelled' THEN
    RAISE EXCEPTION 'Cannot receive a cancelled purchase order';
  END IF;

  SELECT id INTO v_warehouse_id FROM public.inventory_locations WHERE location_type = 'warehouse' LIMIT 1;
  IF v_warehouse_id IS NULL THEN
    RAISE EXCEPTION 'Central warehouse location not configured';
  END IF;

  FOR v_item IN SELECT * FROM public.purchase_items WHERE purchase_id = p_purchase_id LOOP
    INSERT INTO public.inventory_balances (location_id, battery_product_id, quantity)
    VALUES (v_warehouse_id, v_item.battery_product_id, v_item.quantity)
    ON CONFLICT (location_id, battery_product_id) DO UPDATE
      SET quantity = public.inventory_balances.quantity + EXCLUDED.quantity,
          updated_at = now();

    INSERT INTO public.stock_movements (
      battery_product_id, location_id, movement_type, quantity_delta,
      reference_type, reference_id, notes, created_by
    ) VALUES (
      v_item.battery_product_id, v_warehouse_id, 'PURCHASE_RECEIVED', v_item.quantity,
      'purchase', p_purchase_id, 'Purchase Ref: ' || v_purchase.purchase_reference, auth.uid()
    );
  END LOOP;

  UPDATE public.purchases
  SET receive_status = 'Received', received_at = now(), received_by = auth.uid()
  WHERE id = p_purchase_id;

  INSERT INTO public.audit_logs (actor_id, action, entity_type, entity_id, metadata)
  VALUES (auth.uid(), 'PURCHASE_RECEIVED', 'purchase', p_purchase_id, jsonb_build_object('ref', v_purchase.purchase_reference));
END;
$$;

-- 3. Atomic Stock Transfer: Central Warehouse -> Service Vehicle
CREATE OR REPLACE FUNCTION public.transfer_warehouse_to_vehicle(
  p_vehicle_id UUID,
  p_battery_product_id UUID,
  p_quantity INTEGER,
  p_received_by UUID DEFAULT NULL,
  p_notes TEXT DEFAULT NULL
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_role TEXT;
  v_warehouse_id UUID;
  v_vehicle_location_id UUID;
  v_available INTEGER;
  v_transfer_id UUID;
  v_transfer_number TEXT;
BEGIN
  v_role := public.current_user_role();
  IF v_role NOT IN ('admin', 'warehouse_manager') THEN
    RAISE EXCEPTION 'Unauthorized to perform stock transfers';
  END IF;

  IF p_quantity <= 0 THEN
    RAISE EXCEPTION 'Transfer quantity must be greater than zero';
  END IF;

  SELECT id INTO v_warehouse_id FROM public.inventory_locations WHERE location_type = 'warehouse' LIMIT 1;
  SELECT location_id INTO v_vehicle_location_id FROM public.service_vehicles WHERE id = p_vehicle_id;

  IF v_warehouse_id IS NULL OR v_vehicle_location_id IS NULL THEN
    RAISE EXCEPTION 'Invalid warehouse or destination vehicle';
  END IF;

  SELECT quantity INTO v_available
  FROM public.inventory_balances
  WHERE location_id = v_warehouse_id AND battery_product_id = p_battery_product_id
  FOR UPDATE;

  IF v_available IS NULL OR v_available < p_quantity THEN
    RAISE EXCEPTION 'Insufficient warehouse stock (Available: %, Requested: %)', COALESCE(v_available, 0), p_quantity;
  END IF;

  -- Deduct warehouse
  UPDATE public.inventory_balances
  SET quantity = quantity - p_quantity, updated_at = now()
  WHERE location_id = v_warehouse_id AND battery_product_id = p_battery_product_id;

  -- Credit vehicle
  INSERT INTO public.inventory_balances (location_id, battery_product_id, quantity)
  VALUES (v_vehicle_location_id, p_battery_product_id, p_quantity)
  ON CONFLICT (location_id, battery_product_id) DO UPDATE
    SET quantity = public.inventory_balances.quantity + EXCLUDED.quantity,
        updated_at = now();

  v_transfer_number := 'TRF-' || to_char(now(), 'YYYYMMDD') || '-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 5));

  INSERT INTO public.stock_transfers (
    transfer_number, source_location_id, destination_vehicle_id,
    battery_product_id, quantity, transferred_by, received_by, notes
  ) VALUES (
    v_transfer_number, v_warehouse_id, p_vehicle_id,
    p_battery_product_id, p_quantity, auth.uid(), p_received_by, p_notes
  ) RETURNING id INTO v_transfer_id;

  -- Record both sides in immutable ledger
  INSERT INTO public.stock_movements (
    battery_product_id, location_id, movement_type, quantity_delta,
    reference_type, reference_id, notes, created_by
  ) VALUES
  (
    p_battery_product_id, v_warehouse_id, 'WAREHOUSE_TO_VEHICLE', -p_quantity,
    'transfer', v_transfer_id, 'Transfer Out: ' || v_transfer_number, auth.uid()
  ),
  (
    p_battery_product_id, v_vehicle_location_id, 'WAREHOUSE_TO_VEHICLE', p_quantity,
    'transfer', v_transfer_id, 'Transfer In: ' || v_transfer_number, auth.uid()
  );

  INSERT INTO public.audit_logs (actor_id, action, entity_type, entity_id, metadata)
  VALUES (auth.uid(), 'STOCK_TRANSFER', 'stock_transfer', v_transfer_id, jsonb_build_object('transfer_number', v_transfer_number, 'qty', p_quantity));

  RETURN v_transfer_id;
END;
$$;

-- 4. Record Damaged Stock
CREATE OR REPLACE FUNCTION public.record_damaged_stock(
  p_location_id UUID,
  p_battery_product_id UUID,
  p_quantity INTEGER,
  p_reason TEXT
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_role TEXT;
  v_available INTEGER;
BEGIN
  v_role := public.current_user_role();
  IF v_role NOT IN ('admin', 'warehouse_manager') THEN
    RAISE EXCEPTION 'Unauthorized to record damaged stock';
  END IF;

  IF p_quantity <= 0 THEN
    RAISE EXCEPTION 'Damaged quantity must be positive';
  END IF;

  SELECT quantity INTO v_available
  FROM public.inventory_balances
  WHERE location_id = p_location_id AND battery_product_id = p_battery_product_id
  FOR UPDATE;

  IF v_available IS NULL OR v_available < p_quantity THEN
    RAISE EXCEPTION 'Insufficient stock at location to mark as damaged';
  END IF;

  UPDATE public.inventory_balances
  SET quantity = quantity - p_quantity, updated_at = now()
  WHERE location_id = p_location_id AND battery_product_id = p_battery_product_id;

  INSERT INTO public.stock_movements (
    battery_product_id, location_id, movement_type, quantity_delta,
    reference_type, notes, created_by
  ) VALUES (
    p_battery_product_id, p_location_id, 'DAMAGED', -p_quantity,
    'manual', p_reason, auth.uid()
  );
END;
$$;

-- 5. Record Battery Installation (Atomic, Idempotent, Vehicle Stock Deducted + Warranty)
CREATE OR REPLACE FUNCTION public.record_battery_installation(
  p_service_order_id UUID,
  p_battery_product_id UUID,
  p_quantity INTEGER DEFAULT 1,
  p_notes TEXT DEFAULT NULL
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_role TEXT;
  v_order RECORD;
  v_vehicle RECORD;
  v_product RECORD;
  v_available INTEGER;
  v_installation_id UUID;
  v_warranty_number TEXT;
  v_existing_id UUID;
BEGIN
  v_role := public.current_user_role();
  IF v_role NOT IN ('admin', 'technician') THEN
    RAISE EXCEPTION 'Unauthorized to record battery installation';
  END IF;

  IF p_quantity <= 0 THEN
    RAISE EXCEPTION 'Installation quantity must be positive';
  END IF;

  SELECT * INTO v_order FROM public.service_orders WHERE id = p_service_order_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Service order not found';
  END IF;

  IF v_role = 'technician' AND v_order.assigned_technician_id <> auth.uid() THEN
    RAISE EXCEPTION 'Technicians can only record installations on their own assigned orders';
  END IF;

  IF v_order.status = 'Cancelled' THEN
    RAISE EXCEPTION 'Cannot install battery on a cancelled order';
  END IF;

  IF v_order.service_type <> 'Battery Replacement' THEN
    RAISE EXCEPTION 'Battery installation is only valid for Battery Replacement service orders';
  END IF;

  IF v_order.assigned_vehicle_id IS NULL THEN
    RAISE EXCEPTION 'Service order has no assigned service vehicle';
  END IF;

  -- Prevent double deduction
  SELECT id INTO v_existing_id
  FROM public.battery_installations
  WHERE service_order_id = p_service_order_id AND is_reversed = false;
  IF v_existing_id IS NOT NULL THEN
    RAISE EXCEPTION 'Battery installation already recorded for this service order';
  END IF;

  SELECT * INTO v_vehicle FROM public.service_vehicles WHERE id = v_order.assigned_vehicle_id;
  SELECT * INTO v_product FROM public.battery_products WHERE id = p_battery_product_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Battery product not found';
  END IF;

  SELECT quantity INTO v_available
  FROM public.inventory_balances
  WHERE location_id = v_vehicle.location_id AND battery_product_id = p_battery_product_id
  FOR UPDATE;

  IF v_available IS NULL OR v_available < p_quantity THEN
    RAISE EXCEPTION 'Insufficient vehicle stock (Available: %, Requested: %)', COALESCE(v_available, 0), p_quantity;
  END IF;

  -- Deduct vehicle stock
  UPDATE public.inventory_balances
  SET quantity = quantity - p_quantity, updated_at = now()
  WHERE location_id = v_vehicle.location_id AND battery_product_id = p_battery_product_id;

  -- Create installation record
  INSERT INTO public.battery_installations (
    service_order_id, customer_id, service_vehicle_id, battery_product_id,
    quantity, unit_selling_price, installed_by, notes
  ) VALUES (
    p_service_order_id, v_order.customer_id, v_vehicle.id, p_battery_product_id,
    p_quantity, v_product.selling_price, auth.uid(), p_notes
  ) RETURNING id INTO v_installation_id;

  -- Record ledger movement
  INSERT INTO public.stock_movements (
    battery_product_id, location_id, movement_type, quantity_delta,
    reference_type, reference_id, notes, created_by
  ) VALUES (
    p_battery_product_id, v_vehicle.location_id, 'BATTERY_INSTALLED', -p_quantity,
    'installation', v_installation_id, 'Order: ' || v_order.order_number, auth.uid()
  );

  -- Create Warranty
  v_warranty_number := 'WRN-' || to_char(now(), 'YYYYMMDD') || '-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 5));
  INSERT INTO public.warranties (
    warranty_number, battery_installation_id, customer_id, battery_product_id,
    warranty_months, start_date, end_date, status
  ) VALUES (
    v_warranty_number, v_installation_id, v_order.customer_id, p_battery_product_id,
    v_product.warranty_months, CURRENT_DATE, (CURRENT_DATE + (v_product.warranty_months || ' months')::interval)::date, 'Active'
  );

  -- Mark order Completed if not already
  IF v_order.status <> 'Completed' THEN
    UPDATE public.service_orders SET status = 'Completed' WHERE id = p_service_order_id;
    INSERT INTO public.service_status_history (service_order_id, previous_status, new_status, changed_by, notes)
    VALUES (p_service_order_id, v_order.status, 'Completed', auth.uid(), 'Battery installed (' || v_warranty_number || ')');
  END IF;

  RETURN v_installation_id;
END;
$$;

-- 6. Reverse Battery Installation (Admin only)
CREATE OR REPLACE FUNCTION public.reverse_battery_installation(
  p_installation_id UUID,
  p_reason TEXT
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_inst RECORD;
  v_vehicle_loc_id UUID;
BEGIN
  IF public.current_user_role() <> 'admin' THEN
    RAISE EXCEPTION 'Only Admin can reverse a battery installation';
  END IF;

  SELECT * INTO v_inst FROM public.battery_installations WHERE id = p_installation_id FOR UPDATE;
  IF NOT FOUND OR v_inst.is_reversed THEN
    RAISE EXCEPTION 'Installation not found or already reversed';
  END IF;

  SELECT location_id INTO v_vehicle_loc_id FROM public.service_vehicles WHERE id = v_inst.service_vehicle_id;

  INSERT INTO public.inventory_balances (location_id, battery_product_id, quantity)
  VALUES (v_vehicle_loc_id, v_inst.battery_product_id, v_inst.quantity)
  ON CONFLICT (location_id, battery_product_id) DO UPDATE
    SET quantity = public.inventory_balances.quantity + EXCLUDED.quantity,
        updated_at = now();

  INSERT INTO public.stock_movements (
    battery_product_id, location_id, movement_type, quantity_delta,
    reference_type, reference_id, notes, created_by
  ) VALUES (
    v_inst.battery_product_id, v_vehicle_loc_id, 'REVERSAL', v_inst.quantity,
    'installation', p_installation_id, 'Reversal: ' || COALESCE(p_reason, 'Admin reversal'), auth.uid()
  );

  UPDATE public.battery_installations
  SET is_reversed = true, reversed_at = now(), reversed_by = auth.uid()
  WHERE id = p_installation_id;

  UPDATE public.warranties SET status = 'Void' WHERE battery_installation_id = p_installation_id;
END;
$$;
