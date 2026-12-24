import { describe, it, expect, vi } from "vitest";
import { enquirySchema, generateTrackingCode, trackingSchema } from "@/lib/platform";
import { buildAdminEnquiryEmail } from "@/lib/admin-email";
import { locales, localeOf, packs, t } from "@/lib/i18n";
import {
  getPreferredLanguage,
  rememberLanguagePreference,
  saveCookieConsent,
} from "@/lib/cookie-consent";
import { getLegalContent, type LegalDocument } from "@/lib/legal-content";
import "@/lib/translations";
describe("REDCORE business rules", () => {
  it("defaults unsupported languages to French", () => {
    expect(localeOf("xx")).toBe("fr");
  });
  it("preserves all six selected languages", () => {
    for (const locale of locales) expect(localeOf(locale)).toBe(locale);
  });
  it("normalizes a tracking code without inventing shipment information", () => {
    expect(trackingSchema.parse(" rvx-2026-000125 ")).toBe("RVX-2026-000125");
  });
  it("rejects an empty tracking code", () => {
    expect(trackingSchema.safeParse(" ").success).toBe(false);
  });
  it("requires a real email address for an enquiry", () => {
    expect(
      enquirySchema.safeParse({
        kind: "contact",
        full_name: "Test Customer",
        email: "not-email",
        subject: "Test",
        message: "Request",
      }).success,
    ).toBe(false);
  });
  it("builds a contact notification email and escapes untrusted HTML", () => {
    const data = enquirySchema.parse({
      kind: "contact",
      full_name: "Test Customer",
      email: "test@example.com",
      subject: "Help <script>alert(1)</script>",
      message: "Line one\n<script>alert(2)</script>",
    });

    const email = buildAdminEnquiryEmail(data);

    expect(email.subject).toContain("Help <script>alert(1)</script>");
    expect(email.html).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");
    expect(email.html).toContain("Line one<br>&lt;script&gt;alert(2)&lt;/script&gt;");
    expect(email.html).not.toContain("<script>");
    expect(email.text).toContain("Line one\n<script>alert(2)</script>");
  });
  it("includes route and cargo details in a quote notification", () => {
    const data = enquirySchema.parse({
      kind: "quote",
      full_name: "Test Customer",
      email: "test@example.com",
      origin_country: "France",
      origin_city: "Paris",
      destination_country: "Italy",
      destination_city: "Rome",
      category: "vehicles",
      method: "road",
      weight: 1200,
      description: "A vehicle",
    });

    const email = buildAdminEnquiryEmail(data);

    expect(email.subject).toContain("Test Customer");
    expect(email.text).toContain("Départ : Paris, France");
    expect(email.text).toContain("Destination : Rome, Italy");
    expect(email.text).toContain("Véhicules");
    expect(email.text).toContain("A vehicle");
  });
  it("requires a contact subject and message", () => {
    expect(
      enquirySchema.safeParse({
        kind: "contact",
        full_name: "Test Customer",
        email: "test@example.com",
        subject: "",
        message: "",
      }).success,
    ).toBe(false);
  });
  it("requires transport origin and destination for a quote", () => {
    expect(
      enquirySchema.safeParse({
        kind: "quote",
        full_name: "Test Customer",
        email: "test@example.com",
        description: "Vehicle",
      }).success,
    ).toBe(false);
  });
  it("rejects a negative cargo weight", () => {
    expect(
      enquirySchema.safeParse({
        kind: "quote",
        full_name: "Test Customer",
        email: "test@example.com",
        origin_country: "France",
        origin_city: "Paris",
        destination_country: "Germany",
        destination_city: "Berlin",
        description: "Vehicle",
        weight: -1,
      }).success,
    ).toBe(false);
  });
  it("accepts a complete transport request", () => {
    expect(
      enquirySchema.parse({
        kind: "quote",
        full_name: "Test Customer",
        email: "test@example.com",
        origin_country: "France",
        origin_city: "Paris",
        destination_country: "Germany",
        destination_city: "Berlin",
        description: "Vehicle",
        weight: 1000,
      }).weight,
    ).toBe(1000);
  });
  it("has a complete dictionary for every supported locale", () => {
    const keys = Object.keys(packs.fr);
    for (const locale of locales)
      expect(Object.keys(packs[locale]).sort()).toEqual([...keys].sort());
  });
  it("translates shared interface and error labels in every supported locale", () => {
    const keys = [
      "tagline",
      "languageLabel",
      "navigationLabel",
      "zoomIn",
      "zoomOut",
      "resetView",
      "results",
      "previousPage",
      "nextPage",
      "dashboardIntro",
      "quickAccess",
      "viewDetails",
      "statusChanged",
      "emailNotificationFailed",
      "notFoundEyebrow",
      "notFoundTitle",
      "notFoundDescription",
      "goHome",
      "loadErrorTitle",
      "loadErrorDescription",
      "retry",
      "reviews",
      "reviewsTitle",
      "reviewsDesc",
      "reviewPositiveLabel",
      "reviewPositiveText",
      "reviewConstructiveLabel",
      "reviewConstructiveText",
      "reviewBalancedLabel",
      "reviewBalancedText",
      "reviewCommunicationLabel",
      "reviewCommunicationText",
      "reviewQuoteLabel",
      "reviewQuoteText",
      "reviewPickupLabel",
      "reviewPickupText",
      "reviewTrackingLabel",
      "reviewTrackingText",
      "reviewProfessionalismLabel",
      "reviewProfessionalismText",
      "reviewRecommendationLabel",
      "reviewRecommendationText",
      "reviewsContactCta",
      "namePlaceholder",
      "emailPlaceholder",
      "phonePlaceholder",
      "subjectPlaceholder",
      "messagePlaceholder",
      "originCountryPlaceholder",
      "originCityPlaceholder",
      "destinationCountryPlaceholder",
      "destinationCityPlaceholder",
      "weightPlaceholder",
      "dimensionsPlaceholder",
      "descriptionPlaceholder",
      "additionalPlaceholder",
      "contactDetailsTitle",
      "contactDefaultAddress",
      "contactDefaultHours",
      "contactMapTitle",
      "contactMapLink",
      "contactMapFrame",
      "contactMapDescription",
      "trackingHowTitle",
      "trackingHowDescription",
      "trackingStepCode",
      "trackingStepSearch",
      "trackingStepDetails",
      "authPageTitle",
      "resetPageTitle",
      "adminPageTitle",
      "cookieBannerTitle",
      "cookieBannerDescription",
      "cookiePreferencesTitle",
      "cookiePreferencesDescription",
      "cookieNecessary",
      "cookieNecessaryDescription",
      "cookiePreferencesCategory",
      "cookiePreferencesCategoryDescription",
      "cookieAnalytics",
      "cookieAnalyticsDescription",
      "cookieMarketing",
      "cookieMarketingDescription",
      "cookieAlwaysActive",
      "cookieAcceptAll",
      "cookieRejectOptional",
      "cookieCustomize",
      "cookieSaveChoices",
      "cookieManage",
      "cookiePolicyIntro",
      "cookieClose",
    ] as const;
    for (const locale of locales) {
      for (const key of keys) expect(t(locale, key).trim().length).toBeGreaterThan(0);
    }
    expect(new Set(locales.map((locale) => t(locale, "notFoundTitle"))).size).toBe(locales.length);
  });
  it("only remembers the selected language when preference consent is enabled", () => {
    const values = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
      removeItem: (key: string) => values.delete(key),
    });
    document.cookie = "redcore_cookie_consent=; Max-Age=0; Path=/";
    try {
      rememberLanguagePreference("de");
      expect(getPreferredLanguage()).toBe("fr");
      expect(localStorage.getItem("redcore-language")).toBeNull();

      saveCookieConsent({
        necessary: true,
        preferences: true,
        analytics: false,
        marketing: false,
        version: 1,
      });
      rememberLanguagePreference("de");
      expect(getPreferredLanguage()).toBe("de");

      saveCookieConsent({
        necessary: true,
        preferences: false,
        analytics: false,
        marketing: false,
        version: 1,
      });
      rememberLanguagePreference("fr");
      expect(localStorage.getItem("redcore-language")).toBeNull();
      expect(getPreferredLanguage()).toBe("fr");
    } finally {
      document.cookie = "redcore_cookie_consent=; Max-Age=0; Path=/";
      vi.unstubAllGlobals();
    }
  });
  it("provides localized legal pages with contact details", () => {
    const documents: LegalDocument[] = ["privacy", "terms", "cookies"];
    for (const document of documents) {
      const localized = locales.map((locale) => getLegalContent(locale, document));
      expect(new Set(localized).size).toBe(locales.length);
      for (const content of localized) {
        expect(content.length).toBeGreaterThan(500);
        expect(content).toContain("00000");
        expect(content).toContain("+33 0 00 00 00 00");
      }
    }
  });
  it("generates cryptographically random tracking codes", () => {
    const first = generateTrackingCode();
    const second = generateTrackingCode();
    expect(first).toMatch(/^RVX-\d{4}-[A-F0-9]{30}$/);
    expect(second).toMatch(/^RVX-\d{4}-[A-F0-9]{30}$/);
    expect(first).not.toBe(second);
  });
});
