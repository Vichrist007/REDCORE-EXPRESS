import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { t, localeOf, type Locale } from "@/lib/i18n";
import { getPreferredLanguage, rememberLanguagePreference } from "@/lib/cookie-consent";
import { Brand } from "@/components/brand";
import { Field } from "@/components/public-pages";
import { LanguagePicker } from "@/components/site-shell";
export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Connexion | REDCORE EXPRESS" },
      { name: "robots", content: "noindex,nofollow" },
      { name: "description", content: "Accès sécurisé administrateur REDCORE EXPRESS." },
      { property: "og:title", content: "REDCORE EXPRESS Administration" },
      { property: "og:description", content: "Accès sécurisé administrateur." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});
function Page() {
  const [locale, setLocale] = useState<Locale>("fr");
  useEffect(() => {
    setLocale(localeOf(getPreferredLanguage()));
  }, []);
  useEffect(() => {
    document.title = t(locale, "authPageTitle");
  }, [locale]);
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [forgot, setForgot] = useState(false);
  const [message, setMessage] = useState("");
  return (
    <div className="auth-container">
      <form
        className="auth-card"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setMessage("");
          const data = new FormData(e.currentTarget);
          const email = String(data.get("email"));
          try {
            if (forgot) {
              const { error } = await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: window.location.origin + "/reset-password",
              });
              setMessage(t(locale, error ? "error" : "recoverySent"));
            } else {
              const { error } = await supabase.auth.signInWithPassword({
                email,
                password: String(data.get("password")),
              });
              if (error) setMessage(t(locale, "error"));
              else await navigate({ to: "/admin/dashboard" });
            }
          } finally {
            setBusy(false);
          }
        }}
      >
        <div className="auth-card-topbar">
          <Brand />
          <LanguagePicker
            locale={locale}
            onChange={(l) => {
              setLocale(l);
              rememberLanguagePreference(l);
            }}
          />
        </div>
        <h1>{t(locale, forgot ? "reset" : "login")}</h1>
        <Field locale={locale} label="email" name="email" type="email" required />
        {!forgot && (
          <Field locale={locale} label="password" name="password" type="password" required />
        )}
        <button className="button primary" disabled={busy}>
          {t(locale, busy ? "loading" : forgot ? "reset" : "signIn")}
        </button>
        <p>
          <button
            type="button"
            className="plain-button"
            onClick={() => {
              setForgot(!forgot);
              setMessage("");
            }}
          >
            {t(locale, forgot ? "login" : "forgot")}
          </button>
        </p>
        {message && <p role="status">{message}</p>}
      </form>
    </div>
  );
}
