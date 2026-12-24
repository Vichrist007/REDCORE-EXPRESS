import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { z } from "zod";
import { generateTrackingCode } from "./platform";
const tabSchema = z.enum([
  "dashboard",
  "shipments",
  "codes",
  "customers",
  "quotes",
  "messages",
  "users",
  "settings",
  "profile",
  "notifications",
]);
const readSchema = z.object({
  tab: tabSchema,
  customer: z.uuid().optional(),
  q: z.string().max(100).default(""),
  page: z.number().int().min(1).max(100000).default(1),
  status: z.string().max(40).default(""),
  sort: z.enum(["newest", "oldest"]).default("newest"),
});
export const readAdmin = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .validator((d: unknown) => readSchema.parse(d))
  .handler(async ({ data, context }) => {
    const role = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (role.error || !role.data) throw new Error("Forbidden");
    const tables = {
      shipments: "shipments",
      codes: "tracking_codes",
      customers: "customers",
      quotes: "quote_requests",
      messages: "contact_messages",
      users: "profiles",
      settings: "website_settings",
      profile: "profiles",
      notifications: "notifications",
    } as const;
    if (data.tab === "dashboard") {
      const stats = await context.supabase.rpc("dashboard_stats");
      const recent = await context.supabase
        .from("shipments")
        .select("*")
        .order("created_at", { ascending: false })
        .order("id")
        .limit(8);
      if (stats.error || recent.error) throw new Error("Read failed");
      return {
        rows: recent.data,
        count: recent.data.length,
        stats: stats.data,
        userId: context.userId,
      };
    }
    let query = context.supabase.from(tables[data.tab]).select("*", { count: "exact" });
    if (data.customer && data.tab === "shipments")
      query = query.filter("customer_id", "eq", data.customer);
    if (data.customer && data.tab === "quotes") {
      const customer = await context.supabase
        .from("customers")
        .select("email")
        .eq("id", data.customer)
        .single();
      if (customer.error) throw new Error("Customer not found");
      query = query.filter("email", "eq", customer.data.email);
    }
    if (data.tab === "profile") query = query.eq("id", context.userId);
    if (data.q) {
      const columns: Partial<Record<typeof data.tab, string[]>> = {
        shipments: [
          "tracking_code",
          "sender_name",
          "sender_email",
          "recipient_name",
          "recipient_email",
          "origin_city",
          "destination_city",
        ],
        codes: ["code"],
        customers: ["full_name", "email", "phone", "city", "country"],
        quotes: [
          "full_name",
          "email",
          "origin_city",
          "origin_country",
          "destination_city",
          "destination_country",
          "description",
        ],
        messages: ["full_name", "email", "phone", "subject", "message"],
        users: ["display_name"],
        notifications: ["type", "status"],
      };
      const term = data.q.trim().replace(/[,%_()."\\]/g, "");
      const searchableColumns = columns[data.tab] ?? [];
      if (term && searchableColumns.length) {
        query = query.or(searchableColumns.map((column) => `${column}.ilike.%${term}%`).join(","));
      }
    }
    if (data.status && ["shipments", "quotes", "messages"].includes(data.tab))
      query = query.filter("status", "eq", data.status);
    if (data.tab !== "settings")
      query = query.order("created_at", { ascending: data.sort === "oldest" });
    const result = await query.order("id").range((data.page - 1) * 20, data.page * 20 - 1);
    if (result.error) throw new Error("Read failed");
    return { rows: result.data, count: result.count ?? 0, stats: null, userId: context.userId };
  });
const short = z.string().trim().max(200);
const email = z.union([z.email(), z.literal("")]);
export const shipmentSchema = z.object({
  id: z.uuid().optional(),
  tracking_code: short.min(1).regex(/^RVX-\d{4}-[A-Z0-9-]{1,30}$/),
  category: z.enum([
    "vehicles",
    "motorcycles",
    "commercial",
    "furniture",
    "parcels",
    "industrial",
    "containers",
    "oversized",
  ]),
  method: z.enum(["road", "sea", "air"]),
  description: z.string().max(5000),
  weight: z.coerce.number().min(0).max(1000000),
  dimensions: short,
  origin_country: short.min(1),
  origin_city: short.min(1),
  destination_country: short.min(1),
  destination_city: short.min(1),
  current_location: short,
  sender_name: short.min(1),
  sender_email: email,
  sender_phone: short,
  sender_address: short,
  recipient_name: short.min(1),
  recipient_email: email,
  recipient_phone: short,
  recipient_address: short,
  status: z.enum([
    "registered",
    "picked_up",
    "processing",
    "in_transit",
    "customs",
    "arrived",
    "out_for_delivery",
    "delivered",
    "delayed",
  ]),
  estimated_delivery: z.string().default(""),
  instructions: z.string().max(5000),
});
const actionSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("inviteAdmin"), email: z.email(), redirect: z.url() }),
  z.object({ action: z.literal("saveShipment"), value: shipmentSchema }),
  z.object({ action: z.literal("deleteShipment"), id: z.uuid() }),
  z.object({ action: z.literal("generateCode") }),
  z.object({
    action: z.literal("saveCode"),
    code: short.regex(/^RVX-\d{4}-[A-Z0-9-]{1,30}$/),
    shipment_id: z.union([z.uuid(), z.literal("")]).default(""),
  }),
  z.object({ action: z.literal("toggleCode"), id: z.uuid(), active: z.boolean() }),
  z.object({
    action: z.literal("event"),
    id: z.uuid(),
    status: z.enum([
      "registered",
      "picked_up",
      "processing",
      "in_transit",
      "customs",
      "arrived",
      "out_for_delivery",
      "delivered",
      "delayed",
    ]),
    location: short,
    description: z.string().max(5000),
    date: z.iso.datetime({ offset: true }),
  }),
  z.object({
    action: z.literal("quoteStatus"),
    id: z.uuid(),
    status: z.enum(["new", "processing", "sent", "accepted", "declined"]),
  }),
  z.object({ action: z.literal("messageStatus"), id: z.uuid(), status: z.enum(["new", "read"]) }),
  z.object({
    action: z.literal("saveCustomer"),
    id: z.uuid().optional(),
    full_name: short.min(1),
    email: z.email(),
    phone: short,
    country: short,
    city: short,
    address: short,
  }),
  z.object({
    action: z.literal("saveSettings"),
    email: email,
    phone: short,
    address: short,
    hours: short,
    coverage: z.array(short).max(60),
    privacy: z.string().max(20000),
    terms: z.string().max(20000),
    cookies: z.string().max(20000),
  }),
  z.object({
    action: z.literal("saveProfile"),
    display_name: short,
    avatar_url: z.union([z.url().startsWith("https://"), z.literal("")]),
    language: z.enum(["fr", "en", "de", "it", "es", "pt"]),
  }),
]);
export const writeAdmin = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: unknown) => actionSchema.parse(d))
  .handler(async ({ data, context }) => {
    const c = context.supabase;
    const role = await c.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (role.error) {
      console.error("Admin role check failed", {
        code: role.error.code,
        message: role.error.message,
      });
      throw new Error("Forbidden");
    }
    if (!role.data) throw new Error("Forbidden");
    let result: { error: { code?: string; message: string } | null; data?: unknown } | undefined;
    switch (data.action) {
      case "inviteAdmin": {
        const { getRequest } = await import("@tanstack/react-start/server");
        const origin = new URL(getRequest().url).origin;
        if (new URL(data.redirect).origin !== origin) throw new Error("Invalid redirect");
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const invited = await supabaseAdmin.auth.admin.inviteUserByEmail(data.email, {
          redirectTo: data.redirect,
        });
        if (invited.error || !invited.data.user) {
          console.error(
            "Admin invitation failed",
            invited.error?.status,
            invited.error?.code,
            invited.error?.message,
          );
          return { ok: false, data: "invitation_failed" };
        }
        result = await supabaseAdmin
          .from("user_roles")
          .upsert({ user_id: invited.data.user.id, role: "admin" }, { onConflict: "user_id,role" });
        break;
      }
      case "generateCode": {
        let code = "";
        for (let attempt = 0; attempt < 10; attempt++) {
          code = generateTrackingCode();
          const existing = await c
            .from("tracking_codes")
            .select("id")
            .eq("code", code)
            .maybeSingle();
          if (existing.error) throw new Error("Code generation failed");
          if (!existing.data) {
            const inserted = await c
              .from("tracking_codes")
              .insert({ code })
              .select("code")
              .single();
            if (inserted.error) throw new Error("Code generation failed");
            result = { error: null, data: code };
            break;
          }
        }
        if (!result?.data) throw new Error("Code generation failed");
        break;
      }
      case "saveShipment": {
        const { id, ...value } = data.value;
        result = await c.rpc("save_shipment", {
          payload: { ...value, estimated_delivery: value.estimated_delivery || null },
          ...(id ? { shipment_id: id } : {}),
        });
        break;
      }
      case "deleteShipment":
        result = await c.from("shipments").delete().eq("id", data.id);
        break;
      case "saveCode": {
        if (data.shipment_id) {
          const shipment = await c
            .from("shipments")
            .select("tracking_code")
            .eq("id", data.shipment_id)
            .single();
          if (shipment.error || shipment.data.tracking_code !== data.code)
            throw new Error("Code must match shipment");
        }
        const existing = await c
          .from("tracking_codes")
          .select("id,shipment_id")
          .eq("code", data.code)
          .maybeSingle();
        if (existing.error) throw new Error("Read failed");
        if (existing.data?.shipment_id && existing.data.shipment_id !== data.shipment_id)
          throw new Error("Code already assigned");
        result = existing.data
          ? await c
              .from("tracking_codes")
              .update({ shipment_id: data.shipment_id || null })
              .eq("id", existing.data.id)
          : await c
              .from("tracking_codes")
              .insert({ code: data.code, shipment_id: data.shipment_id || null });
        break;
      }
      case "toggleCode":
        result = await c.from("tracking_codes").update({ active: data.active }).eq("id", data.id);
        break;
      case "event":
        result = await c.rpc("add_tracking_event", {
          shipment: data.id,
          new_status: data.status,
          new_location: data.location,
          event_description: data.description,
          event_date: data.date,
        });
        break;
      case "quoteStatus":
        result = await c.from("quote_requests").update({ status: data.status }).eq("id", data.id);
        break;
      case "messageStatus":
        result = await c.from("contact_messages").update({ status: data.status }).eq("id", data.id);
        break;
      case "saveCustomer": {
        const { action: _, id, ...value } = data;
        result = id
          ? await c.from("customers").update(value).eq("id", id)
          : await c.from("customers").insert(value);
        break;
      }
      case "saveSettings": {
        const { action: _, ...value } = data;
        result = await c.from("website_settings").update(value).eq("id", "main");
        break;
      }
      case "saveProfile":
        result = await c
          .from("profiles")
          .update({
            display_name: data.display_name,
            avatar_url: data.avatar_url,
            language: data.language,
          })
          .eq("id", context.userId);
        break;
    }
    if (!result) throw new Error("Action failed");
    if (result.error) {
      console.error(`Admin action failed (${data.action})`, {
        code: result.error.code,
        message: result.error.message,
      });
      throw new Error("Save failed");
    }
    return { ok: true, data: result.data ?? null };
  });
