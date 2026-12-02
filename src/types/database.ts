export type UserRole = "admin" | "warehouse_manager" | "technician";

export type BatteryType = "SMF" | "AGM" | "EFB";

export type Emirate = "Dubai" | "Sharjah";

export type ServiceOrderStatus =
  | "Pending"
  | "Confirmed"
  | "Assigned"
  | "Dispatched"
  | "In Progress"
  | "Completed"
  | "Cancelled";

export type VehicleStatus = "Active" | "Inactive" | "Under Maintenance";

export type MovementType =
  | "PURCHASE_RECEIVED"
  | "WAREHOUSE_TO_VEHICLE"
  | "BATTERY_INSTALLED"
  | "DAMAGED"
  | "STOCK_ADJUSTMENT"
  | "RETURN"
  | "REVERSAL";

export interface Role {
  id: string;
  name: UserRole;
  description: string | null;
}

export interface Profile {
  id: string;
  role_id: string;
  full_name: string;
  phone: string | null;
  email: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  roles?: Role;
}

export interface BatteryBrand {
  id: string;
  name: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface BatteryProduct {
  id: string;
  brand_id: string;
  battery_type: BatteryType;
  ampere_capacity: number;
  model_number: string;
  sku: string;
  purchase_price?: number;
  selling_price: number;
  warranty_months: number;
  description: string | null;
  status: "active" | "inactive";
  created_at: string;
  updated_at: string;
  battery_brands?: BatteryBrand;
}

export interface InventoryLocation {
  id: string;
  location_type: "warehouse" | "vehicle";
  name: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ServiceVehicle {
  id: string;
  location_id: string;
  vehicle_name: string;
  registration_number: string;
  assigned_technician_id: string | null;
  emirate: Emirate;
  status: VehicleStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
  profiles?: Pick<Profile, "id" | "full_name" | "phone"> | null;
}

export interface InventoryBalance {
  id: string;
  location_id: string;
  battery_product_id: string;
  quantity: number;
  updated_at: string;
  inventory_locations?: InventoryLocation;
  battery_products?: BatteryProduct;
}

export interface StockMovement {
  id: string;
  battery_product_id: string;
  location_id: string;
  movement_type: MovementType;
  quantity_delta: number;
  reference_type: string | null;
  reference_id: string | null;
  notes: string | null;
  created_by: string | null;
  created_at: string;
  battery_products?: BatteryProduct;
  inventory_locations?: InventoryLocation;
  profiles?: Pick<Profile, "id" | "full_name"> | null;
}

export interface Customer {
  id: string;
  customer_name: string;
  phone: string;
  whatsapp: string | null;
  email: string | null;
  emirate: Emirate | null;
  area: string | null;
  address: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface CustomerVehicle {
  id: string;
  customer_id: string;
  make: string;
  model: string;
  year: number | null;
  created_at: string;
  updated_at: string;
}

export interface ServiceOrder {
  id: string;
  order_number: string;
  customer_id: string;
  customer_vehicle_id: string | null;
  service_type: string;
  emirate: Emirate;
  area: string | null;
  address: string | null;
  google_maps_link: string | null;
  preferred_contact_method: string | null;
  requested_battery_brand: string | null;
  requested_battery_type: string | null;
  requested_battery_capacity: string | null;
  assigned_technician_id: string | null;
  assigned_vehicle_id: string | null;
  status: ServiceOrderStatus;
  service_amount: number;
  additional_details: string | null;
  source: "website" | "admin";
  created_at: string;
  updated_at: string;
  customers?: Customer;
  customer_vehicles?: CustomerVehicle | null;
  assigned_technician?: Pick<Profile, "id" | "full_name" | "phone"> | null;
  assigned_vehicle?: Pick<ServiceVehicle, "id" | "vehicle_name" | "registration_number" | "location_id"> | null;
}

export interface BusinessSettings {
  id: string;
  business_name: string;
  logo_url: string | null;
  official_phone: string | null;
  whatsapp_number: string | null;
  business_email: string | null;
  service_locations: string[];
  availability_text: string;
  default_currency: string;
  default_warranty_months: number;
  service_types: string[];
  updated_at: string;
}

export interface ServiceComparison {
  id: string;
  service_slug: string;
  service_title: string;
  before_image_url: string | null;
  after_image_url: string | null;
  before_focal_position: string;
  after_focal_position: string;
  comparison_title: string | null;
  description: string | null;
  alt_text: string | null;
  display_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}
