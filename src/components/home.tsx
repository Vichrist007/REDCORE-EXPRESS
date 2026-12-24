import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Globe,
  ShieldCheck,
  Truck,
  Ship,
  Plane,
  Package,
  Car,
  Armchair,
  Container,
  Factory,
  Bike,
  Boxes,
  Headphones,
  Route,
  Search,
  MapPin,
} from "lucide-react";
import { useState, lazy, Suspense } from "react";
import { ClientOnly } from "@tanstack/react-router";
const CoverageMap = lazy(() => import("./coverage-map"));
import { t, type Locale } from "@/lib/i18n";
import { FinalCTA } from "./site-shell";
export const cargoImages = {
  vehicles: "/images/vehicles.jpg",
  motorcycles: "/images/motorcycles.jpg",
  commercial: "/images/parcels.jpg",
  furniture: "/images/furniture.jpg",
  parcels: "/images/parcels.jpg",
  industrial: "/images/industrial.jpg",
  containers: "/images/containers.jpg",
  oversized: "/images/industrial.jpg",
};
export const modeImages = {
  road: "/images/transport-hero.jpg",
  sea: "/images/sea-freight.jpg",
  air: "/images/air-freight.jpg",
};
export function TrackingInput({ locale }: { locale: Locale }) {
  const [code, setCode] = useState("");
  const navigate = useNavigate();
  return (
    <form
      className="tracking-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (locale === "fr") {
          navigate({ to: "/suivre-mon-colis", search: { code } });
        } else {
          navigate({ to: "/$locale/suivre-mon-colis", params: { locale }, search: { code } });
        }
      }}
    >
      <Package size={22} />
      <input
        required
        aria-label={t(locale, "code")}
        placeholder={t(locale, "trackingPlaceholder")}
        value={code}
        onChange={(e) => setCode(e.target.value)}
        maxLength={80}
      />
      <button className="button primary" type="submit">
        {t(locale, "track")}
        <ArrowRight size={18} />
      </button>
    </form>
  );
}
export function ServiceCards({ locale, detailed = false }: { locale: Locale; detailed?: boolean }) {
  return (
    <div className="service-grid">
      {(["road", "sea", "air"] as const).map((mode, i) => {
        const Icon = [Truck, Ship, Plane][i] ?? Truck;
        return (
          <article className="service-card" key={mode}>
            <div className="service-image">
              <img src={modeImages[mode]} alt={t(locale, mode)} loading="lazy" />
              <span className="mode-icon">
                <Icon size={25} />
              </span>
              <span className="service-number">0{i + 1}</span>
            </div>
            <div className="service-body">
              <h3>{t(locale, mode)}</h3>
              <p>{t(locale, `${mode}Desc`)}</p>
              {detailed && (
                <ul className="service-features">
                  <li>
                    <Check size={16} aria-hidden="true" />
                    <span>{t(locale, "secure")}</span>
                  </li>
                  <li>
                    <Check size={16} aria-hidden="true" />
                    <span>{t(locale, "personal")}</span>
                  </li>
                </ul>
              )}
              {locale === "fr" ? (
                <Link to={detailed ? "/demander-un-devis" : "/services"}>
                  {t(locale, detailed ? "quote" : "details")}
                  <ArrowUpRight size={18} />
                </Link>
              ) : (
                <Link
                  to={detailed ? "/$locale/demander-un-devis" : "/$locale/services"}
                  params={{ locale }}
                >
                  {t(locale, detailed ? "quote" : "details")}
                  <ArrowUpRight size={18} />
                </Link>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
export function FreightCards({ locale }: { locale: Locale }) {
  const keys = [
    "vehicles",
    "motorcycles",
    "commercial",
    "furniture",
    "parcels",
    "industrial",
    "containers",
    "oversized",
  ] as const;
  const icons = [Car, Bike, Boxes, Armchair, Package, Factory, Container, Truck];
  return (
    <div className="freight-grid">
      {keys.map((k, i) => {
        const Icon = icons[i] ?? Package;
        const content = (
          <>
            <img src={cargoImages[k]} alt={t(locale, k)} loading="lazy" width={512} height={512} />
            <div className="freight-card-content">
              <Icon size={29} />
              <h3>{t(locale, k)}</h3>
              <ArrowUpRight size={18} />
            </div>
          </>
        );
        return locale === "fr" ? (
          <Link key={k} to="/services/$service" params={{ service: k }} className="freight-card">
            {content}
          </Link>
        ) : (
          <Link
            key={k}
            to="/$locale/services/$service"
            params={{ locale, service: k }}
            className="freight-card"
          >
            {content}
          </Link>
        );
      })}
    </div>
  );
}
export function Home({ locale }: { locale: Locale }) {
  return (
    <>
      <section className="hero">
        <img
          className="hero-image"
          src="/images/transport-hero.jpg"
          alt={t(locale, "road")}
          width={1792}
          height={1008}
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="container hero-content">
          <div className="hero-tag">
            <span />
            {t(locale, "eyebrow")}
          </div>
          <h1>
            {t(locale, "hero1")}
            <br />
            {t(locale, "hero2")}
            <br />
            <em>{t(locale, "hero3")}</em>
          </h1>
          <p>{t(locale, "intro")}</p>
          <div className="hero-buttons">
            {locale === "fr" ? (
              <>
                <Link className="button primary" to="/demander-un-devis">
                  {t(locale, "quote")}
                  <ArrowUpRight size={19} />
                </Link>
                <Link className="button outline-light" to="/suivre-mon-colis">
                  <Package size={18} />
                  {t(locale, "trackMine")}
                </Link>
              </>
            ) : (
              <>
                <Link
                  className="button primary"
                  to="/$locale/demander-un-devis"
                  params={{ locale }}
                >
                  {t(locale, "quote")}
                  <ArrowUpRight size={19} />
                </Link>
                <Link
                  className="button outline-light"
                  to="/$locale/suivre-mon-colis"
                  params={{ locale }}
                >
                  <Package size={18} />
                  {t(locale, "trackMine")}
                </Link>
              </>
            )}
          </div>
        </div>
      </section>
      <div className="container tracking-wrap">
        <div className="tracking-panel">
          <div className="tracking-label">
            <div className="tracking-icon">
              <Search size={23} />
            </div>
            <div>
              <h3>{t(locale, "trackMine")}</h3>
              <p>{t(locale, "trackingHint")}</p>
            </div>
          </div>
          <TrackingInput locale={locale} />
        </div>
      </div>
      <div className="trust-row container">
        {(
          [
            [ShieldCheck, "secure"],
            [Globe, "europe"],
            [Headphones, "personal"],
          ] as const
        ).map(([Icon, key]) => (
          <div key={key}>
            <Icon size={20} />
            <span>{t(locale, key)}</span>
          </div>
        ))}
      </div>
      <section className="section solutions-section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{t(locale, "solutions")}</span>
            <h2>
              {t(locale, "partner")}
              <br />
              <span className="subtle-heading">{t(locale, "possibilities")}</span>
            </h2>
          </div>
          <p>{t(locale, "partnerDesc")}</p>
        </div>
        <ServiceCards locale={locale} />
        <div className="center-link">
          {locale === "fr" ? (
            <Link to="/services">
              {t(locale, "allSolutions")}
              <ArrowRight size={18} />
            </Link>
          ) : (
            <Link to="/$locale/services" params={{ locale }}>
              {t(locale, "allSolutions")}
              <ArrowRight size={18} />
            </Link>
          )}
        </div>
      </section>
      <section className="section freight-section">
        <div className="container">
          <span className="eyebrow">{t(locale, "freight")}</span>
          <h2>{t(locale, "moreParcels")}</h2>
          <p className="section-desc">{t(locale, "freightDesc")}</p>
          <FreightCards locale={locale} />
        </div>
      </section>
      <section className="section container why-section">
        <div>
          <span className="eyebrow">{t(locale, "difference")}</span>
          <h2>{t(locale, "why")}</h2>
          <p>{t(locale, "whyDesc")}</p>
          {locale === "fr" ? (
            <Link className="text-link" to="/a-propos">
              {t(locale, "about")}
              <ArrowRight size={18} />
            </Link>
          ) : (
            <Link className="text-link" to="/$locale/a-propos" params={{ locale }}>
              {t(locale, "about")}
              <ArrowRight size={18} />
            </Link>
          )}
        </div>
        <div className="why-list">
          {(
            [
              [Route, "multimodal", "multimodalDesc"],
              [Package, "transparent", "transparentDesc"],
              [Headphones, "support", "supportDesc"],
            ] as const
          ).map(([Icon, title, desc]) => (
            <div key={title}>
              <span>
                <Icon size={26} />
              </span>
              <div>
                <h3>{t(locale, title)}</h3>
                <p>{t(locale, desc)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="coverage-section section">
        <div className="container coverage-grid">
          <div>
            <span className="eyebrow">{t(locale, "network")}</span>
            <h2>{t(locale, "coverage")}</h2>
            <p>{t(locale, "coverageDesc")}</p>
            <small>{t(locale, "coverageNote")}</small>
            {locale === "fr" ? (
              <Link to="/demander-un-devis" className="button primary">
                {t(locale, "getQuote")}
                <ArrowUpRight size={18} />
              </Link>
            ) : (
              <Link to="/$locale/demander-un-devis" params={{ locale }} className="button primary">
                {t(locale, "getQuote")}
                <ArrowUpRight size={18} />
              </Link>
            )}
          </div>
          <ClientOnly
            fallback={
              <div className="coverage-visual">
                <Globe size={220} />
              </div>
            }
          >
            <Suspense
              fallback={
                <div className="coverage-visual">
                  <Globe size={220} />
                </div>
              }
            >
              <CoverageMap locale={locale} />
            </Suspense>
          </ClientOnly>
        </div>
      </section>
      <section className="section container process">
        <span className="eyebrow">{t(locale, "how")}</span>
        <h2>{t(locale, "howTitle")}</h2>
        <div className="steps">
          {([1, 2, 3, 4] as const).map((n) => (
            <div key={n}>
              <span className="step-number">0{n}</span>
              <h3>{t(locale, `step${n}`)}</h3>
              <p>{t(locale, `step${n}Desc`)}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="section faq-section">
        <div className="container faq-grid">
          <div>
            <span className="eyebrow">{t(locale, "faq")}</span>
            <h2>{t(locale, "faqTitle")}</h2>
            {locale === "fr" ? (
              <Link className="text-link" to="/contact">
                {t(locale, "contact")}
                <ArrowUpRight size={18} />
              </Link>
            ) : (
              <Link className="text-link" to="/$locale/contact" params={{ locale }}>
                {t(locale, "contact")}
                <ArrowUpRight size={18} />
              </Link>
            )}
          </div>
          <div>
            {([1, 2, 3, 4, 5] as const).map((n) => (
              <details key={n}>
                <summary>
                  {t(locale, `faq${n}`)}
                  <span>+</span>
                </summary>
                <p>{t(locale, `faq${n}Answer`)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
