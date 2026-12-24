import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { trackingSchema } from "./platform";
export const publicData = createServerFn({ method: "GET" })
  .validator((v: unknown) => z.object({ code: trackingSchema.optional() }).parse(v))
  .handler(async ({ data }) => {
    const { publicClient } = await import("./public.server");
    const client = publicClient();
    const settings = await client
      .from("website_settings")
      .select("email,phone,address,hours,coverage,privacy,terms,cookies")
      .eq("id", "main")
      .single();
    if (settings.error) throw new Error("Service unavailable");
    if (!data.code) return { settings: settings.data, shipment: null };
    const result = await client.rpc("track_shipment", { code_input: data.code });
    if (result.error) throw new Error("Service unavailable");
    return { settings: settings.data, shipment: result.data };
  });

export const publicContactSettings = createServerFn({ method: "GET" })
  .validator((v: unknown) => z.object({}).parse(v))
  .handler(async () => {
    const { publicClient } = await import("./public.server");
    const settings = await publicClient()
      .from("website_settings")
      .select("email,phone,address,hours")
      .eq("id", "main")
      .single();
    if (settings.error) throw new Error("Service unavailable");
    return { settings: settings.data };
  });
