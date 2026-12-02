import test from "node:test";
import assert from "node:assert/strict";
import {
  assistanceRequestSchema,
  batteryEnquirySchema,
  contactFormSchema,
} from "../src/lib/validators/public.ts";
import {
  batteryProductSchema,
  stockTransferSchema,
} from "../src/lib/validators/admin.ts";
import { checkRateLimit } from "../src/lib/rate-limit.ts";

test("assistanceRequestSchema validates valid Dubai battery request", () => {
  const res = assistanceRequestSchema.safeParse({
    customer_name: "Ahmed Al Mansoori",
    phone: "+971501234567",
    service_type: "Battery Replacement",
    emirate: "Dubai",
    area: "Al Barsha",
    address: "Mall of the Emirates P2 Parking",
    vehicle_make: "Toyota",
    vehicle_model: "Land Cruiser",
    vehicle_year: 2022,
    preferred_contact_method: "WhatsApp",
    requested_battery_type: "AGM",
  });
  assert.equal(res.success, true);
});

test("assistanceRequestSchema rejects unsupported emirate", () => {
  const res = assistanceRequestSchema.safeParse({
    customer_name: "Test User",
    phone: "+971501234567",
    service_type: "Tyre Change",
    emirate: "Abu Dhabi",
    area: "Corniche",
    address: "Street 1",
    vehicle_make: "Nissan",
    vehicle_model: "Altima",
    vehicle_year: 2021,
    preferred_contact_method: "Phone Call",
  });
  assert.equal(res.success, false);
});

test("batteryEnquirySchema and contactFormSchema validate required fields", () => {
  assert.equal(
    batteryEnquirySchema.safeParse({
      customer_name: "Sara",
      phone: "+971551112233",
      vehicle_make: "BMW",
      vehicle_model: "X5",
      vehicle_year: 2023,
      required_battery_info: "Need AGM 95Ah price and availability",
    }).success,
    true
  );

  assert.equal(
    contactFormSchema.safeParse({
      customer_name: "Omar",
      phone: "+971509998877",
      email: "invalid-email",
      message: "Hello",
    }).success,
    false
  );
});

test("admin validators enforce positive stock transfer quantities and valid battery types", () => {
  assert.equal(
    stockTransferSchema.safeParse({
      destination_vehicle_id: "550e8400-e29b-41d4-a716-446655440000",
      battery_product_id: "550e8400-e29b-41d4-a716-446655440001",
      quantity: 0,
    }).success,
    false
  );

  assert.equal(
    batteryProductSchema.safeParse({
      brand_id: "550e8400-e29b-41d4-a716-446655440000",
      battery_type: "AGM",
      ampere_capacity: 70,
      model_number: "DIN70",
      sku: "ES-AGM-70",
      purchase_price: 250,
      selling_price: 420,
      warranty_months: 18,
    }).success,
    true
  );
});

test("checkRateLimit blocks requests after threshold", () => {
  const key = `test-ip-${Date.now()}`;
  assert.equal(checkRateLimit(key, 2, 10_000).allowed, true);
  assert.equal(checkRateLimit(key, 2, 10_000).allowed, true);
  assert.equal(checkRateLimit(key, 2, 10_000).allowed, false);
});
