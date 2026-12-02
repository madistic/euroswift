# DATABASE SCHEMA – EUROSWIFT

All tables reside in the `public` schema of Supabase PostgreSQL, use `UUID` primary keys (`gen_random_uuid()`), and include `created_at` and `updated_at` (`TIMESTAMPTZ`) managed via triggers. Monetary columns use `NUMERIC(12, 2)`.

---

## 1. Core Tables & Relationships

### 1.1 Authentication & RBAC
1. **`roles`**
   - `id` (UUID PK)
   - `name` (TEXT UNIQUE: `'admin'`, `'warehouse_manager'`, `'technician'`)
   - `description` (TEXT)
2. **`profiles`**
   - `id` (UUID PK, FK → `auth.users(id)` ON DELETE CASCADE)
   - `role_id` (UUID FK → `roles(id)`)
   - `full_name` (TEXT NOT NULL)
   - `phone` (TEXT)
   - `email` (TEXT)
   - `is_active` (BOOLEAN DEFAULT true)
   - `created_at`, `updated_at`

### 1.2 Customers & Vehicles
3. **`customers`**
   - `id` (UUID PK)
   - `customer_name` (TEXT NOT NULL)
   - `phone` (TEXT UNIQUE NOT NULL) — *normalized phone for deduplication*
   - `whatsapp` (TEXT)
   - `email` (TEXT)
   - `emirate` (TEXT)
   - `area` (TEXT)
   - `address` (TEXT)
   - `notes` (TEXT)
   - `created_at`, `updated_at`
4. **`customer_vehicles`**
   - `id` (UUID PK)
   - `customer_id` (UUID FK → `customers(id)` ON DELETE CASCADE)
   - `make` (TEXT NOT NULL)
   - `model` (TEXT NOT NULL)
   - `year` (INTEGER)
   - `created_at`, `updated_at`
   - *Unique constraint on `(customer_id, make, model, year)` to avoid duplicates*

### 1.3 Battery Catalog & Suppliers
5. **`battery_brands`**
   - `id` (UUID PK)
   - `name` (TEXT UNIQUE NOT NULL)
   - `is_active` (BOOLEAN DEFAULT true)
   - `created_at`, `updated_at`
6. **`battery_products`**
   - `id` (UUID PK)
   - `brand_id` (UUID FK → `battery_brands(id)`)
   - `battery_type` (TEXT CHECK IN `('SMF', 'AGM', 'EFB')`)
   - `ampere_capacity` (INTEGER NOT NULL CHECK `> 0`)
   - `model_number` (TEXT NOT NULL)
   - `sku` (TEXT UNIQUE NOT NULL)
   - `purchase_price` (NUMERIC(12,2) NOT NULL CHECK `>= 0`)
   - `selling_price` (NUMERIC(12,2) NOT NULL CHECK `>= 0`)
   - `warranty_months` (INTEGER NOT NULL CHECK `>= 0`)
   - `description` (TEXT)
   - `status` (TEXT CHECK IN `('active', 'inactive')` DEFAULT `'active'`)
   - `created_at`, `updated_at`
   - *Note: No editable stock column on this table.*
7. **`suppliers`**
   - `id` (UUID PK)
   - `name` (TEXT NOT NULL)
   - `contact_number` (TEXT)
   - `email` (TEXT)
   - `address` (TEXT)
   - `notes` (TEXT)
   - `is_active` (BOOLEAN DEFAULT true)
   - `created_at`, `updated_at`

### 1.4 Locations, Service Vehicles & Inventory Ledger
8. **`inventory_locations`**
   - `id` (UUID PK)
   - `location_type` (TEXT CHECK IN `('warehouse', 'vehicle')`)
   - `name` (TEXT NOT NULL)
   - `is_active` (BOOLEAN DEFAULT true)
   - `created_at`, `updated_at`
9. **`service_vehicles`**
   - `id` (UUID PK)
   - `location_id` (UUID UNIQUE FK → `inventory_locations(id)`)
   - `vehicle_name` (TEXT NOT NULL)
   - `registration_number` (TEXT UNIQUE NOT NULL)
   - `assigned_technician_id` (UUID FK → `profiles(id)` NULLABLE)
   - `emirate` (TEXT CHECK IN `('Dubai', 'Sharjah')`)
   - `status` (TEXT CHECK IN `('Active', 'Inactive', 'Under Maintenance')` DEFAULT `'Active'`)
   - `notes` (TEXT)
   - `created_at`, `updated_at`
10. **`inventory_balances`** *(Synchronized transactionally by DB functions)*
    - `id` (UUID PK)
    - `location_id` (UUID FK → `inventory_locations(id)`)
    - `battery_product_id` (UUID FK → `battery_products(id)`)
    - `quantity` (INTEGER NOT NULL DEFAULT 0 CHECK `quantity >= 0`)
    - `updated_at`
    - *Unique `(location_id, battery_product_id)`*
11. **`stock_movements`** *(Immutable ledger)*
    - `id` (UUID PK)
    - `battery_product_id` (UUID FK → `battery_products(id)`)
    - `location_id` (UUID FK → `inventory_locations(id)`)
    - `movement_type` (TEXT CHECK IN `('PURCHASE_RECEIVED', 'WAREHOUSE_TO_VEHICLE', 'BATTERY_INSTALLED', 'DAMAGED', 'STOCK_ADJUSTMENT', 'RETURN', 'REVERSAL')`)
    - `quantity_delta` (INTEGER NOT NULL CHECK `quantity_delta <> 0`)
    - `reference_type` (TEXT) *(e.g. `'purchase'`, `'transfer'`, `'installation'`, `'manual'`)*
    - `reference_id` (UUID)
    - `notes` (TEXT)
    - `created_by` (UUID FK → `profiles(id)`)
    - `created_at`
12. **`stock_transfers`**
    - `id` (UUID PK)
    - `transfer_number` (TEXT UNIQUE NOT NULL)
    - `source_location_id` (UUID FK → `inventory_locations(id)`)
    - `destination_vehicle_id` (UUID FK → `service_vehicles(id)`)
    - `battery_product_id` (UUID FK → `battery_products(id)`)
    - `quantity` (INTEGER NOT NULL CHECK `quantity > 0`)
    - `transfer_date` (TIMESTAMPTZ NOT NULL DEFAULT now())
    - `transferred_by` (UUID FK → `profiles(id)`)
    - `received_by` (UUID FK → `profiles(id)` NULLABLE)
    - `notes` (TEXT)
    - `created_at`

### 1.5 Purchases
13. **`purchases`**
    - `id` (UUID PK)
    - `purchase_reference` (TEXT UNIQUE NOT NULL)
    - `supplier_id` (UUID FK → `suppliers(id)`)
    - `purchase_date` (DATE NOT NULL)
    - `total_amount` (NUMERIC(12,2) NOT NULL DEFAULT 0)
    - `payment_status` (TEXT CHECK IN `('Pending', 'Partial', 'Paid')` DEFAULT `'Pending'`)
    - `receive_status` (TEXT CHECK IN `('Ordered', 'Received', 'Cancelled')` DEFAULT `'Ordered'`)
    - `received_at` (TIMESTAMPTZ)
    - `received_by` (UUID FK → `profiles(id)`)
    - `notes` (TEXT)
    - `created_by` (UUID FK → `profiles(id)`)
    - `created_at`, `updated_at`
14. **`purchase_items`**
    - `id` (UUID PK)
    - `purchase_id` (UUID FK → `purchases(id)` ON DELETE CASCADE)
    - `battery_product_id` (UUID FK → `battery_products(id)`)
    - `quantity` (INTEGER NOT NULL CHECK `quantity > 0`)
    - `unit_purchase_price` (NUMERIC(12,2) NOT NULL CHECK `>= 0`)
    - `line_total` (NUMERIC(12,2) GENERATED ALWAYS AS (`quantity * unit_purchase_price`) STORED)

### 1.6 Service Orders, Installations & Warranties
15. **`service_orders`**
    - `id` (UUID PK)
    - `order_number` (TEXT UNIQUE NOT NULL)
    - `customer_id` (UUID FK → `customers(id)`)
    - `customer_vehicle_id` (UUID FK → `customer_vehicles(id)` NULLABLE)
    - `service_type` (TEXT NOT NULL) *(e.g. `'Battery Replacement'`, `'Tyre Change'`, `'Jump Start Assistance'`, `'Emergency Fuel Delivery'`, `'Locked Car Access Support'`)*
    - `emirate` (TEXT CHECK IN `('Dubai', 'Sharjah')`)
    - `area` (TEXT)
    - `address` (TEXT)
    - `google_maps_link` (TEXT)
    - `preferred_contact_method` (TEXT)
    - `requested_battery_brand` (TEXT)
    - `requested_battery_type` (TEXT)
    - `requested_battery_capacity` (TEXT)
    - `assigned_technician_id` (UUID FK → `profiles(id)` NULLABLE)
    - `assigned_vehicle_id` (UUID FK → `service_vehicles(id)` NULLABLE)
    - `status` (TEXT CHECK IN `('Pending', 'Confirmed', 'Assigned', 'Dispatched', 'In Progress', 'Completed', 'Cancelled')` DEFAULT `'Pending'`)
    - `service_amount` (NUMERIC(12,2) DEFAULT 0 CHECK `>= 0`)
    - `additional_details` (TEXT)
    - `source` (TEXT CHECK IN `('website', 'admin')` DEFAULT `'website'`)
    - `created_at`, `updated_at`
16. **`service_status_history`**
    - `id` (UUID PK)
    - `service_order_id` (UUID FK → `service_orders(id)` ON DELETE CASCADE)
    - `previous_status` (TEXT)
    - `new_status` (TEXT NOT NULL)
    - `changed_by` (UUID FK → `profiles(id)` NULLABLE)
    - `notes` (TEXT)
    - `created_at`
17. **`battery_installations`**
    - `id` (UUID PK)
    - `service_order_id` (UUID UNIQUE FK → `service_orders(id)`) *(prevents double deduction per order)*
    - `customer_id` (UUID FK → `customers(id)`)
    - `service_vehicle_id` (UUID FK → `service_vehicles(id)`)
    - `battery_product_id` (UUID FK → `battery_products(id)`)
    - `quantity` (INTEGER NOT NULL CHECK `quantity > 0`)
    - `unit_selling_price` (NUMERIC(12,2) NOT NULL CHECK `>= 0`)
    - `total_battery_amount` (NUMERIC(12,2) GENERATED ALWAYS AS (`quantity * unit_selling_price`) STORED)
    - `installation_date` (TIMESTAMPTZ NOT NULL DEFAULT now())
    - `installed_by` (UUID FK → `profiles(id)`)
    - `is_reversed` (BOOLEAN DEFAULT false)
    - `reversed_at` (TIMESTAMPTZ)
    - `reversed_by` (UUID FK → `profiles(id)`)
    - `notes` (TEXT)
    - `created_at`
18. **`warranties`**
    - `id` (UUID PK)
    - `warranty_number` (TEXT UNIQUE NOT NULL)
    - `battery_installation_id` (UUID UNIQUE FK → `battery_installations(id)`)
    - `customer_id` (UUID FK → `customers(id)`)
    - `battery_product_id` (UUID FK → `battery_products(id)`)
    - `warranty_months` (INTEGER NOT NULL)
    - `start_date` (DATE NOT NULL)
    - `end_date` (DATE NOT NULL)
    - `status` (TEXT CHECK IN `('Active', 'Claimed', 'Expired', 'Void')` DEFAULT `'Active'`)
    - `created_at`

### 1.7 Public Enquiries, Settings & Audit
19. **`public_enquiries`** *(Contact form & Battery enquiry submissions)*
    - `id` (UUID PK)
    - `enquiry_type` (TEXT CHECK IN `('contact', 'battery_enquiry')`)
    - `customer_name` (TEXT NOT NULL)
    - `phone` (TEXT NOT NULL)
    - `email` (TEXT)
    - `vehicle_make` (TEXT)
    - `vehicle_model` (TEXT)
    - `vehicle_year` (INTEGER)
    - `current_battery_type` (TEXT)
    - `message` (TEXT NOT NULL)
    - `status` (TEXT CHECK IN `('New', 'Reviewed', 'Resolved')` DEFAULT `'New'`)
    - `created_at`, `updated_at`
20. **`business_settings`**
    - `id` (UUID PK)
    - `business_name` (TEXT NOT NULL DEFAULT `'EUROSWIFT – Auto Services Mobile'`)
    - `logo_url` (TEXT)
    - `official_phone` (TEXT)
    - `whatsapp_number` (TEXT)
    - `business_email` (TEXT)
    - `service_locations` (JSONB DEFAULT `'["Dubai", "Sharjah"]'`)
    - `availability_text` (TEXT DEFAULT `'24/7 Roadside Assistance'`)
    - `default_currency` (TEXT DEFAULT `'AED'`)
    - `default_warranty_months` (INTEGER DEFAULT 12)
    - `service_types` (JSONB)
    - `updated_at`
21. **`audit_logs`**
    - `id` (UUID PK)
    - `actor_id` (UUID FK → `profiles(id)` NULLABLE)
    - `action` (TEXT NOT NULL)
    - `entity_type` (TEXT NOT NULL)
    - `entity_id` (UUID)
    - `metadata` (JSONB)
    - `created_at`

---

## 2. Transactional Database Functions (RPCs)

1. `submit_public_assistance_request(...)`: Validates input, upserts `customers` by normalized `phone`, upserts `customer_vehicles`, creates `service_orders` with generated `ES-YYYYMMDD-XXXX` `order_number` and `Pending` status, and logs `service_status_history`.
2. `receive_purchase_order(p_purchase_id UUID)`: Locks `purchases` row; verifies `receive_status = 'Ordered'`; loops through `purchase_items` to insert `PURCHASE_RECEIVED` rows in `stock_movements` and increment `inventory_balances` for the central warehouse; marks purchase `Received` atomically.
3. `transfer_warehouse_to_vehicle(...)`: Locks warehouse `inventory_balances` row; verifies `quantity >= requested`; deducts warehouse, credits vehicle `inventory_balances`, inserts two `WAREHOUSE_TO_VEHICLE` ledger rows (`-qty` warehouse, `+qty` vehicle), and records `stock_transfers`.
4. `record_damaged_stock(...)`: Locks location `inventory_balances`; verifies `quantity >= damaged_qty`; deducts balance and records `DAMAGED` movement with reason and actor.
5. `record_battery_installation(...)`: Verifies order is a battery service and not cancelled; verifies no existing non-reversed `battery_installations` row for `service_order_id`; locks assigned vehicle `inventory_balances`; verifies sufficient stock; deducts stock, inserts `BATTERY_INSTALLED` ledger row, creates `battery_installations` and `warranties` records.
6. `reverse_battery_installation(p_installation_id UUID, p_reason TEXT)`: Admin-only RPC; marks installation reversed, credits vehicle stock, inserts `REVERSAL` ledger row, and voids warranty.
