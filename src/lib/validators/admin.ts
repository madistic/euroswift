import { z } from "zod";

export const batteryProductSchema = z.object({
  brand_id: z.string().uuid("Select a valid brand"),
  battery_type: z.enum(["SMF", "AGM", "EFB"]),
  ampere_capacity: z.coerce.number().int().min(1).max(500),
  model_number: z.string().trim().min(1, "Model number is required").max(80),
  sku: z.string().trim().min(1, "SKU is required").max(80),
  purchase_price: z.coerce.number().min(0),
  selling_price: z.coerce.number().min(0),
  warranty_months: z.coerce.number().int().min(0).max(120),
  description: z.string().trim().max(500).optional().or(z.literal("")),
  status: z.enum(["active", "inactive"]).default("active"),
});

export const serviceVehicleSchema = z.object({
  vehicle_name: z.string().trim().min(2, "Vehicle name is required").max(100),
  registration_number: z.string().trim().min(2, "Registration number is required").max(40),
  assigned_technician_id: z.string().uuid().nullable().optional(),
  emirate: z.enum(["Dubai", "Sharjah"]),
  status: z.enum(["Active", "Inactive", "Under Maintenance"]).default("Active"),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
});

export const stockTransferSchema = z.object({
  destination_vehicle_id: z.string().uuid("Select a destination vehicle"),
  battery_product_id: z.string().uuid("Select a battery product"),
  quantity: z.coerce.number().int().min(1, "Quantity must be at least 1"),
  received_by: z.string().uuid().nullable().optional(),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
});

export const supplierSchema = z.object({
  name: z.string().trim().min(2, "Supplier name is required").max(120),
  contact_number: z.string().trim().max(40).optional().or(z.literal("")),
  email: z.string().trim().email("Invalid email").optional().or(z.literal("")),
  address: z.string().trim().max(300).optional().or(z.literal("")),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
});
