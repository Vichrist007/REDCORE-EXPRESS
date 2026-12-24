import { useEffect, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { Cookie } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import {
  getPreferredLanguage,
  readCookieConsent,
  rememberLanguagePreference,
  saveCookieConsent,
  type ConsentPreferences,
  type ConsentSelection,
} from "@/lib/cookie-consent";
import { localeOf, t, type Locale } from "@/lib/i18n";
import "@/lib/translations";

const OPEN_PREFERENCES_EVENT = "redcore:open-cookie-preferences";
const defaultPreferences = (): ConsentSelection => ({
  necessary: true,
  preferences: false,
  analytics: false,
  marketing: false,
  version: 1,
});

export function CookiePreferencesButton({ locale }: { locale: Locale }) {
  return (
    <button
      type="button"
      className="cookie-settings-link"
      onClick={() => window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT))}
    >
      {t(locale, "cookieManage")}
    </button>
  );
}

export function CookieConsent() {
  const pathname = useLocation().pathname;
  const [locale, setLocale] = useState<Locale>("fr");
  const [ready, setReady] = useState(false);
  const [consent, setConsent] = useState<ConsentPreferences | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [draft, setDraft] = useState(defaultPreferences);

  useEffect(() => {
    const pathLocale = pathname.split("/")[1] ?? "";
    if (
      pathLocale &&
      pathLocale !== "auth" &&
      pathLocale !== "admin" &&
      pathLocale !== "reset-password"
    ) {
      setLocale(localeOf(pathLocale));
    } else {
      try {
        setLocale(localeOf(getPreferredLanguage()));
      } catch {
        setLocale("fr");
      }
    }
    setConsent(readCookieConsent());
    setReady(true);

    const openPreferences = () => {
      const current = readCookieConsent();
      setDraft(
        current
          ? {
              necessary: true,
              preferences: current.preferences,
              analytics: current.analytics,
              marketing: current.marketing,
              version: 1,
            }
          : defaultPreferences(),
      );
      setSettingsOpen(true);
    };
    window.addEventListener(OPEN_PREFERENCES_EVENT, openPreferences);
    return () => window.removeEventListener(OPEN_PREFERENCES_EVENT, openPreferences);
  }, [pathname]);

  const save = (next: ConsentSelection) => {
    try {
      const saved = saveCookieConsent(next);
      rememberLanguagePreference(locale);
      setConsent(saved);
      setSettingsOpen(false);
    } catch (error) {
      console.error("Could not save cookie consent preferences", error);
    }
  };

  const acceptAll = () =>
    save({ necessary: true, preferences: true, analytics: true, marketing: true, version: 1 });
  const rejectOptional = () => save(defaultPreferences());
  const customize = () => {
    setDraft(
      consent
        ? {
            necessary: true,
            preferences: consent.preferences,
            analytics: consent.analytics,
            marketing: consent.marketing,
            version: 1,
          }
        : defaultPreferences(),
    );
    setSettingsOpen(true);
  };
  const update = (key: "preferences" | "analytics" | "marketing", checked: boolean) =>
    setDraft((current) => ({ ...current, [key]: checked }));

  if (!ready) return null;

  return (
    <>
      {!consent && !settingsOpen && (
        <>
          <div className="cookie-backdrop" aria-hidden="true" />
          <section className="cookie-banner" aria-label={t(locale, "cookieBannerTitle")}>
            <div className="cookie-banner-copy">
              <h2>{t(locale, "cookieBannerTitle")}</h2>
              <p>{t(locale, "cookieBannerDescription")}</p>
            </div>
            <div className="cookie-banner-actions">
              <button type="button" className="button outline-light" onClick={rejectOptional}>
                {t(locale, "cookieRejectOptional")}
              </button>
              <button type="button" className="button outline-light" onClick={customize}>
                {t(locale, "cookieCustomize")}
              </button>
              <button type="button" className="button primary" onClick={acceptAll}>
                {t(locale, "cookieAcceptAll")}
              </button>
            </div>
          </section>
        </>
      )}
      {consent && !settingsOpen && (
        <button
          type="button"
          className="cookie-reopen"
          aria-label={t(locale, "cookieManage")}
          title={t(locale, "cookieManage")}
          onClick={customize}
        >
          <Cookie aria-hidden="true" size={22} />
        </button>
      )}
      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent closeLabel={t(locale, "cookieClose")} className="cookie-dialog">
          <DialogHeader>
            <DialogTitle>{t(locale, "cookiePreferencesTitle")}</DialogTitle>
            <DialogDescription>{t(locale, "cookiePreferencesDescription")}</DialogDescription>
          </DialogHeader>
          <div className="cookie-categories">
            <CookieCategory
              locale={locale}
              title="cookieNecessary"
              description="cookieNecessaryDescription"
              checked
              disabled
            />
            <CookieCategory
              locale={locale}
              title="cookiePreferencesCategory"
              description="cookiePreferencesCategoryDescription"
              checked={draft.preferences}
              onCheckedChange={(checked) => update("preferences", checked)}
            />
            <CookieCategory
              locale={locale}
              title="cookieAnalytics"
              description="cookieAnalyticsDescription"
              checked={draft.analytics}
              onCheckedChange={(checked) => update("analytics", checked)}
            />
            <CookieCategory
              locale={locale}
              title="cookieMarketing"
              description="cookieMarketingDescription"
              checked={draft.marketing}
              onCheckedChange={(checked) => update("marketing", checked)}
            />
          </div>
          <DialogFooter className="cookie-dialog-actions">
            <button type="button" className="button outline-light" onClick={rejectOptional}>
              {t(locale, "cookieRejectOptional")}
            </button>
            <button type="button" className="button outline-light" onClick={acceptAll}>
              {t(locale, "cookieAcceptAll")}
            </button>
            <button type="button" className="button primary" onClick={() => save(draft)}>
              {t(locale, "cookieSaveChoices")}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

function CookieCategory({
  locale,
  title,
  description,
  checked,
  disabled = false,
  onCheckedChange,
}: {
  locale: Locale;
  title: "cookieNecessary" | "cookiePreferencesCategory" | "cookieAnalytics" | "cookieMarketing";
  description:
    | "cookieNecessaryDescription"
    | "cookiePreferencesCategoryDescription"
    | "cookieAnalyticsDescription"
    | "cookieMarketingDescription";
  checked: boolean;
  disabled?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}) {
  return (
    <div className="cookie-category">
      <div>
        <h3>{t(locale, title)}</h3>
        <p>{t(locale, description)}</p>
      </div>
      {disabled ? (
        <span className="cookie-always-active">{t(locale, "cookieAlwaysActive")}</span>
      ) : (
        <Switch checked={checked} onCheckedChange={onCheckedChange} aria-label={t(locale, title)} />
      )}
    </div>
  );
}
