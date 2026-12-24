import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { t, localeOf, type Locale } from "@/lib/i18n";
import { getPreferredLanguage } from "@/lib/cookie-consent";
import { Brand } from "@/components/brand";
import { Field } from "@/components/public-pages";
import { LanguagePicker } from "@/components/site-shell";
export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Mot de passe | REDCORE EXPRESS" },
      { name: "robots", content: "noindex,nofollow" },
      { name: "description", content: "Réinitialisation sécurisée du mot de passe." },
      { property: "og:title", content: "REDCORE EXPRESS" },
      { property: "og:description", content: "Réinitialisation du mot de passe." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});
function Page() {
  const [locale, setLocale] = useState<Locale>("fr");
  const [valid, setValid] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    setLocale(localeOf(getPreferredLanguage()));
    const type = new URLSearchParams(window.location.hash.slice(1)).get("type");
    setValid(type === "recovery" || type === "invite");
  }, []);
  useEffect(() => {
    document.title = t(locale, "resetPageTitle");
  }, [locale]);
  return (
    <div className="auth-container">
      <form
        className="auth-card"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          const password = String(new FormData(e.currentTarget).get("password"));
          const { error } = await supabase.auth.updateUser({ password });
          setMessage(t(locale, error ? "error" : "save"));
          setBusy(false);
        }}
      >
        <Brand />
        <div style={{ marginTop: 20 }}>
          <LanguagePicker locale={locale} onChange={setLocale} />
        </div>
        <h1>{t(locale, "reset")}</h1>
        {valid ? (
          <>
            <Field locale={locale} label="newPassword" name="password" type="password" required />
            <button className="button primary" disabled={busy}>
              {t(locale, busy ? "loading" : "savePassword")}
            </button>
          </>
        ) : (
          <p>{t(locale, "denied")}</p>
        )}
        {message && <p role="status">{message}</p>}
      </form>
    </div>
  );
}
