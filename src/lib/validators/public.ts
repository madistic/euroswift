import { z } from "zod";

export const assistanceRequestSchema = z.object({
  customer_name: z.string().trim().min(2, "Customer name is required").max(120),
  phone: z
    .string()
    .trim()
    .min(7, "Valid phone number is required")
    .max(25),
  whatsapp: z.string().trim().max(25).optional().or(z.literal("")),
  service_type: z.enum([
    "Battery Replacement",
    "Tyre Change",
    "Jump Start Assistance",
    "Emergency Fuel Delivery",
    "Locked Car Access Support",
  ]),
  emirate: z.enum(["Dubai", "Sharjah"]),
  area: z.string().trim().min(2, "Area is required").max(120),
  address: z.string().trim().min(4, "Full location / address is required").max(300),
  google_maps_link: z
    .string()
    .trim()
    .url("Please enter a valid URL")
    .optional()
    .or(z.literal("")),
  vehicle_make: z.string().trim().min(1, "Vehicle make is required").max(80),
  vehicle_model: z.string().trim().min(1, "Vehicle model is required").max(80),
  vehicle_year: z
    .coerce
    .number()
    .int()
    .min(1960, "Invalid vehicle year")
    .max(2030, "Invalid vehicle year"),
  additional_details: z.string().trim().max(1000).optional().or(z.literal("")),
  preferred_contact_method: z.enum(["Phone Call", "WhatsApp"]),
  requested_battery_brand: z.string().trim().max(80).optional().or(z.literal("")),
  requested_battery_type: z
    .enum(["SMF", "AGM", "EFB", ""])
    .optional(),
  requested_battery_capacity: z.string().trim().max(40).optional().or(z.literal("")),
});

export type AssistanceRequestInput = z.infer<typeof assistanceRequestSchema>;

export const batteryEnquirySchema = z.object({
  customer_name: z.string().trim().min(2, "Name is required").max(120),
  phone: z.string().trim().min(7, "Valid phone number is required").max(25),
  vehicle_make: z.string().trim().min(1, "Vehicle make is required").max(80),
  vehicle_model: z.string().trim().min(1, "Vehicle model is required").max(80),
  vehicle_year: z
    .coerce
    .number()
    .int()
    .min(1960, "Invalid year")
    .max(2030, "Invalid year"),
  current_battery_type: z.string().trim().max(60).optional().or(z.literal("")),
  required_battery_info: z
    .string()
    .trim()
    .min(3, "Please provide required battery information")
    .max(1000),
});

export type BatteryEnquiryInput = z.infer<typeof batteryEnquirySchema>;

export const contactFormSchema = z.object({
  customer_name: z.string().trim().min(2, "Name is required").max(120),
  phone: z.string().trim().min(7, "Valid phone number is required").max(25),
  email: z.string().trim().email("Invalid email").optional().or(z.literal("")),
  message: z.string().trim().min(5, "Message is required").max(2000),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;
