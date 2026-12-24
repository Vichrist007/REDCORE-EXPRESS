import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { localeOf, t } from "@/lib/i18n";

export function NotFoundPage({ fullScreen = false }: { fullScreen?: boolean }) {
  const locale = localeOf(useLocation().pathname.split("/")[1] ?? "fr");

  return (
    <div className={`not-found-page${fullScreen ? " not-found-page-full" : ""}`} lang={locale}>
      <section className="not-found-card" aria-labelledby="not-found-title">
        <div className="not-found-visual" aria-hidden="true">
          <div className="not-found-orbit" />
          <span className="not-found-number">404</span>
          <span className="not-found-pin">
            <MapPin size={24} strokeWidth={2.5} />
          </span>
          <span className="not-found-brand">REDCORE EXPRESS</span>
        </div>
        <div className="not-found-content">
          <p className="not-found-eyebrow">{t(locale, "notFoundEyebrow")}</p>
          <h1 id="not-found-title">{t(locale, "notFoundTitle")}</h1>
          <p className="not-found-description">{t(locale, "notFoundDescription")}</p>
          <div className="not-found-actions">
            {locale === "fr" ? (
              <>
                <Link to="/" className="button primary">
                  {t(locale, "goHome")}
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link to="/services" className="button not-found-secondary">
                  {t(locale, "services")}
                </Link>
              </>
            ) : (
              <>
                <Link to="/$locale" params={{ locale }} className="button primary">
                  {t(locale, "goHome")}
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link
                  to="/$locale/services"
                  params={{ locale }}
                  className="button not-found-secondary"
                >
                  {t(locale, "services")}
                </Link>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
