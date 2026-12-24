const CONSENT_COOKIE = "redcore_cookie_consent";
const CONSENT_MAX_AGE = 60 * 60 * 24 * 180;
const LANGUAGE_KEY = "redcore-language";

export type ConsentPreferences = {
  necessary: true;
  preferences: boolean;
  analytics: boolean;
  marketing: boolean;
  version: 1;
  updatedAt: string;
};

export type ConsentSelection = Omit<ConsentPreferences, "updatedAt">;

export function readCookieConsent(): ConsentPreferences | null {
  const entry = document.cookie
    .split(";")
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(`${CONSENT_COOKIE}=`));
  if (!entry) return null;

  try {
    const stored: unknown = JSON.parse(decodeURIComponent(entry.slice(CONSENT_COOKIE.length + 1)));
    if (
      typeof stored !== "object" ||
      stored === null ||
      !("necessary" in stored) ||
      stored.necessary !== true ||
      !("preferences" in stored) ||
      typeof stored.preferences !== "boolean" ||
      !("analytics" in stored) ||
      typeof stored.analytics !== "boolean" ||
      !("marketing" in stored) ||
      typeof stored.marketing !== "boolean" ||
      !("version" in stored) ||
      stored.version !== 1 ||
      !("updatedAt" in stored) ||
      typeof stored.updatedAt !== "string"
    ) {
      return null;
    }
    return stored as ConsentPreferences;
  } catch {
    return null;
  }
}

export function saveCookieConsent(selection: ConsentSelection): ConsentPreferences {
  const consent: ConsentPreferences = { ...selection, updatedAt: new Date().toISOString() };
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(consent))}; Path=/; Max-Age=${CONSENT_MAX_AGE}; SameSite=Lax${secure}`;
  if (readCookieConsent()?.updatedAt !== consent.updatedAt) {
    throw new Error("The browser did not persist the cookie consent preferences.");
  }
  return consent;
}

export function getPreferredLanguage(): string {
  if (!readCookieConsent()?.preferences) return "fr";
  try {
    return localStorage.getItem(LANGUAGE_KEY) ?? "fr";
  } catch (error) {
    console.error("Could not read the saved language preference", error);
    return "fr";
  }
}

export function rememberLanguagePreference(language: string): void {
  try {
    if (readCookieConsent()?.preferences) localStorage.setItem(LANGUAGE_KEY, language);
    else localStorage.removeItem(LANGUAGE_KEY);
  } catch (error) {
    console.error("Could not save the language preference", error);
  }
}
