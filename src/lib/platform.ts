import { z } from "zod";
export const shipmentStatuses = [
  "registered",
  "picked_up",
  "processing",
  "in_transit",
  "customs",
  "arrived",
  "out_for_delivery",
  "delivered",
  "delayed",
] as const;
export const categories = [
  "vehicles",
  "motorcycles",
  "commercial",
  "furniture",
  "parcels",
  "industrial",
  "containers",
  "oversized",
] as const;
export const enquirySchema = z
  .object({
    kind: z.enum(["quote", "contact"]),
    full_name: z.string().trim().min(2).max(150),
    email: z.email().max(254),
    phone: z.string().max(40).default(""),
    subject: z.string().max(200).default(""),
    message: z.string().max(5000).default(""),
    origin_country: z.string().max(100).default(""),
    origin_city: z.string().max(100).default(""),
    destination_country: z.string().max(100).default(""),
    destination_city: z.string().max(100).default(""),
    category: z.enum(categories).default("parcels"),
    method: z.enum(["road", "sea", "air"]).default("road"),
    weight: z.coerce.number().min(0).max(1000000).default(0),
    dimensions: z.string().max(150).default(""),
    description: z.string().max(5000).default(""),
    desired_date: z.string().max(10).default(""),
    additional_information: z.string().max(5000).default(""),
    challenge: z.string().trim().min(32).max(64).optional().default(""),
    trap: z.string().max(200).default(""),
  })
  .superRefine((v, c) => {
    if (v.kind === "contact" && (!v.subject.trim() || !v.message.trim()))
      c.addIssue({ code: "custom", message: "Subject and message required" });
    if (
      v.kind === "quote" &&
      [
        v.origin_country,
        v.origin_city,
        v.destination_country,
        v.destination_city,
        v.description,
      ].some((x) => !x.trim())
    )
      c.addIssue({ code: "custom", message: "Shipment information required" });
    if (v.desired_date && !/^\d{4}-\d{2}-\d{2}$/.test(v.desired_date))
      c.addIssue({ code: "custom", message: "Invalid date" });
  });
export const trackingSchema = z
  .string()
  .trim()
  .min(1)
  .max(80)
  .transform((v) => v.toUpperCase());

export function generateTrackingCode(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  const random = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
  return `RVX-${new Date().getUTCFullYear()}-${random}`;
}
