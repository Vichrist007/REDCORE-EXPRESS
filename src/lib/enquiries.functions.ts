import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { buildAdminEnquiryEmail } from "./admin-email";
import { enquirySchema } from "./platform";

const CHALLENGE_LIFETIME_MS = 10 * 60 * 1000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const activeChallenges = new Map<string, number>();
const requestCounts = new Map<string, { count: number; expiresAt: number }>();

function pruneChallenge(challenge: string): boolean {
  const expiresAt = activeChallenges.get(challenge);
  if (!expiresAt) return false;
  if (expiresAt < Date.now()) {
    activeChallenges.delete(challenge);
    return false;
  }
  activeChallenges.delete(challenge);
  return true;
}

export const getEnquiryChallenge = createServerFn({ method: "GET" }).handler(async () => {
  const challenge = crypto.randomUUID();
  activeChallenges.set(challenge, Date.now() + CHALLENGE_LIFETIME_MS);
  return { challenge };
});

export const submitEnquiry = createServerFn({ method: "POST" })
  .validator((data: unknown) => enquirySchema.parse(data))
  .handler(async ({ data }) => {
    const request = getRequest();
    const origin = request.headers.get("origin");
    const requestUrl = new URL(request.url);
    if (origin && origin !== requestUrl.origin) {
      console.warn("Enquiry rejected: origin mismatch", {
        origin,
        requestOrigin: requestUrl.origin,
      });
      return { ok: false };
    }
    if (!pruneChallenge(data.challenge)) {
      console.warn("Enquiry rejected: invalid or expired challenge");
      return { ok: false };
    }
    const clientKey =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip")?.trim() ||
      "unknown";
    const now = Date.now();
    const current = requestCounts.get(clientKey);
    if (!current || current.expiresAt <= now) {
      requestCounts.set(clientKey, { count: 1, expiresAt: now + RATE_LIMIT_WINDOW_MS });
    } else {
      if (current.count >= MAX_REQUESTS_PER_WINDOW) {
        console.warn("Enquiry rejected: rate limit exceeded");
        return { ok: false };
      }
      current.count++;
    }
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const id = crypto.randomUUID();
    const contact = {
      id,
      full_name: data.full_name,
      email: data.email,
      phone: data.phone,
      subject: data.subject,
      message: data.message,
    };
    const quote = {
      id,
      full_name: data.full_name,
      email: data.email,
      phone: data.phone,
      origin_country: data.origin_country,
      origin_city: data.origin_city,
      destination_country: data.destination_country,
      destination_city: data.destination_city,
      category: data.category,
      method: data.method,
      weight: data.weight,
      dimensions: data.dimensions,
      description: data.description,
      desired_date: data.desired_date || null,
      additional_information: data.additional_information,
    };
    const { error } =
      data.kind === "contact"
        ? await supabaseAdmin.from("contact_messages").insert(contact)
        : await supabaseAdmin.from("quote_requests").insert(quote);
    if (error) {
      console.error("Enquiry save failed", { code: error.code, message: error.message });
      return { ok: false };
    }
    const resendApiKey = process.env["RESEND_API_KEY"]?.trim();
    const resendFromEmail = process.env["RESEND_FROM_EMAIL"]?.trim();
    const missingEmailConfig = [
      ...(!resendApiKey ? ["RESEND_API_KEY"] : []),
      ...(!resendFromEmail ? ["RESEND_FROM_EMAIL"] : []),
    ];
    if (missingEmailConfig.length) {
      console.error("Admin email notification skipped: missing configuration", {
        enquiryId: id,
        missing: missingEmailConfig,
      });
      return { ok: true, notificationSent: false };
    }

    const { data: settings, error: settingsError } = await supabaseAdmin
      .from("website_settings")
      .select("email")
      .eq("id", "main")
      .maybeSingle();
    const recipient = settings?.email.trim() ?? "";
    if (settingsError || !z.email().safeParse(recipient).success) {
      console.error("Admin email notification skipped: invalid recipient configuration", {
        enquiryId: id,
        code: settingsError?.code,
      });
      return { ok: true, notificationSent: false };
    }

    const email = buildAdminEnquiryEmail(data);
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFromEmail,
          to: [recipient],
          reply_to: data.email,
          subject: email.subject,
          html: email.html,
          text: email.text,
        }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!response.ok) {
        console.error("Admin email notification failed", {
          enquiryId: id,
          status: response.status,
        });
        return { ok: true, notificationSent: false };
      }
    } catch (error) {
      console.error("Admin email notification request failed", {
        enquiryId: id,
        reason: error instanceof Error ? error.message : "Unknown email delivery error",
      });
      return { ok: true, notificationSent: false };
    }
    return { ok: true, notificationSent: true };
  });
