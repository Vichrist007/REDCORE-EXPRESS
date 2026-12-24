import { t, type Locale } from "./i18n";

export type ContactSettings = Partial<{
  email: string | null;
  phone: string | null;
  address: string | null;
  hours: string | null;
}>;

export function getContactInfo(locale: Locale, settings: ContactSettings = {}) {
  return {
    email: settings.email?.trim() || "contact@redcoreexpress.com",
    phone: settings.phone?.trim() || "+33 0 00 00 00 00",
    address: settings.address?.trim() || t(locale, "contactDefaultAddress"),
    hours: settings.hours?.trim() || t(locale, "contactDefaultHours"),
  };
}
