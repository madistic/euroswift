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
import { normalizeImageUrl } from "../src/lib/image-url.ts";
import { isValidLocale, localizePath } from "../src/lib/i18n/config.ts";
import { getDictionary } from "../src/lib/i18n/dictionaries.ts";
import { getServicesByLocale } from "../src/lib/i18n/localized-services.ts";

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

test("normalizeImageUrl handles direct HTTPS URLs and Google Drive sharing links", () => {
  const direct = normalizeImageUrl("https://cdn.example.com/car-before.jpg");
  assert.equal(direct.valid, true);
  assert.equal(direct.isGoogleDrive, false);

  const driveFile = normalizeImageUrl(
    "https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/view?usp=sharing"
  );
  assert.equal(driveFile.valid, true);
  assert.equal(driveFile.isGoogleDrive, true);
  assert.equal(
    driveFile.url,
    "https://drive.google.com/thumbnail?id=1AbCdEfGhIjKlMnOpQrStUvWxYz&sz=w1600"
  );

  const invalid = normalizeImageUrl("javascript:alert(1)");
  assert.equal(invalid.valid, false);
});

test("i18n helpers, dictionaries, and localized services support EN and AR", () => {
  assert.equal(isValidLocale("en"), true);
  assert.equal(isValidLocale("ar"), true);
  assert.equal(isValidLocale("fr"), false);

  assert.equal(localizePath("en", "/"), "/en");
  assert.equal(localizePath("ar", "/services"), "/ar/services");

  const enDict = getDictionary("en");
  const arDict = getDictionary("ar");
  assert.equal(enDict.nav.bookService, "Book a Service");
  assert.equal(arDict.nav.bookService, "احجز خدمة");

  assert.equal(getServicesByLocale("en").length, 5);
  assert.equal(getServicesByLocale("ar").length, 5);
});
