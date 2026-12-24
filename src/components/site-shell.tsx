import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  Clock,
  Globe,
  Mail,
  MapPin,
  Menu,
  Package,
  Phone,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Brand } from "./brand";
import { CookiePreferencesButton } from "./cookie-consent";
import { rememberLanguagePreference } from "@/lib/cookie-consent";
import { getContactInfo, type ContactSettings } from "@/lib/contact-info";
import { languageNames, locales, localeOf, t, type Locale } from "@/lib/i18n";
import "@/lib/translations";
export function useLocale() {
  const path = useLocation().pathname;
  return localeOf(path.split("/")[1] ?? "fr");
}
export function LanguagePicker({
  locale,
  onChange,
  floating = false,
}: {
  locale: Locale;
  onChange: (l: Locale) => void;
  floating?: boolean;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={floating ? "language floating-language" : "language"}
        aria-label={t(locale, "languageLabel")}
      >
        {languageNames[locale]}
        <span>⌄</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" side={floating ? "top" : undefined}>
        {locales.map((l) => (
          <DropdownMenuItem key={l} onClick={() => onChange(l)}>
            {languageNames[l]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
export function FloatingLanguagePicker() {
  const locale = useLocale();
  const path = useLocation().pathname;
  const navigate = useNavigate();
  const segments = path.split("/").filter(Boolean);
  const hasLocalePrefix = locales.includes(segments[0] as Locale);
  const section = segments[hasLocalePrefix ? 1 : 0];
  const service = segments[hasLocalePrefix ? 2 : 1];
  return (
    <LanguagePicker
      locale={locale}
      floating
      onChange={(nextLocale) => {
        rememberLanguagePreference(nextLocale);
        if (section === "services" && service) {
          if (nextLocale === "fr") {
            navigate({ to: "/services/$service", params: { service } });
          } else {
            navigate({
              to: "/$locale/services/$service",
              params: { locale: nextLocale, service },
            });
          }
        } else if (
          section &&
          ["services", "a-propos", "contact", "demander-un-devis", "suivre-mon-colis"].includes(
            section,
          )
        ) {
          const frenchDestinations = {
            services: "/services",
            "a-propos": "/a-propos",
            contact: "/contact",
            "demander-un-devis": "/demander-un-devis",
            "suivre-mon-colis": "/suivre-mon-colis",
          } as const;
          const localizedDestinations = {
            services: "/$locale/services",
            "a-propos": "/$locale/a-propos",
            contact: "/$locale/contact",
            "demander-un-devis": "/$locale/demander-un-devis",
            "suivre-mon-colis": "/$locale/suivre-mon-colis",
          } as const;
          if (nextLocale === "fr") {
            navigate({ to: frenchDestinations[section as keyof typeof frenchDestinations] });
          } else {
            navigate({
              to: localizedDestinations[section as keyof typeof localizedDestinations],
              params: { locale: nextLocale },
            });
          }
        } else if (section) {
          if (nextLocale === "fr") {
            const frenchDestinations = {
              avis: "/avis",
              privacy: "/privacy",
              terms: "/terms",
              cookies: "/cookies",
            } as const;
            if (section in frenchDestinations) {
              navigate({
                to: frenchDestinations[section as keyof typeof frenchDestinations],
              });
            } else {
              navigate({ to: "/" });
            }
          } else {
            if (section === "avis") {
              navigate({ to: "/$locale/avis", params: { locale: nextLocale } });
            } else {
              navigate({
                to: "/$locale/$legal",
                params: { locale: nextLocale, legal: section },
              });
            }
          }
        } else if (nextLocale === "fr") {
          navigate({ to: "/" });
        } else {
          navigate({ to: "/$locale", params: { locale: nextLocale } });
        }
      }}
    />
  );
}
export function SiteHeader() {
  const locale = useLocale();
  const path = useLocation().pathname;
  const [open, setOpen] = useState(false);
  const segments = path.split("/").filter(Boolean);
  const section = segments[locale === "fr" ? 0 : 1] ?? "";
  useEffect(() => {
    rememberLanguagePreference(locale);
    document.documentElement.lang = locale;
  }, [locale]);
  const links = [
    ["home", "/$locale"],
    ["services", "/$locale/services"],
    ["about", "/$locale/a-propos"],
    ["tracking", "/$locale/suivre-mon-colis"],
    ["contact", "/$locale/contact"],
  ] as const;
  const frenchDestinations = {
    services: "/services",
    about: "/a-propos",
    tracking: "/suivre-mon-colis",
    contact: "/contact",
  } as const;
  const activeSection =
    section === ""
      ? "home"
      : section === "services"
        ? "services"
        : section === "a-propos"
          ? "about"
          : section === "suivre-mon-colis"
            ? "tracking"
            : section === "contact"
              ? "contact"
              : null;
  return (
    <>
      <div className="topbar">
        <div className="container">
          <span>
            <Globe size={13} /> {t(locale, "eyebrow")}
          </span>
          <span>
            {t(locale, "tagline")} <span className="top-divider">|</span> {t(locale, "europe")}
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Brand locale={locale} />
          <nav
            aria-label={t(locale, "navigationLabel")}
            className={open ? "main-nav open" : "main-nav"}
          >
            {links.map(([k, to]) => {
              const linkProps = {
                activeOptions: { exact: true },
                className: k === activeSection ? "active" : "",
                "aria-current": k === activeSection ? ("page" as const) : undefined,
                onClick: () => setOpen(false),
              };
              if (locale === "fr") {
                return k === "home" ? (
                  <Link key={k} to="/" {...linkProps}>
                    {t(locale, k)}
                  </Link>
                ) : (
                  <Link key={k} to={frenchDestinations[k]} {...linkProps}>
                    {t(locale, k)}
                  </Link>
                );
              }
              return (
                <Link key={k} to={to} params={{ locale }} {...linkProps}>
                  {t(locale, k)}
                </Link>
              );
            })}
          </nav>
          <div className="header-actions">
            {locale === "fr" ? (
              <Link to="/demander-un-devis" className="button primary header-quote">
                {t(locale, getKey())}
                <ArrowUpRight size={17} />
              </Link>
            ) : (
              <Link
                to="/$locale/demander-un-devis"
                params={{ locale }}
                className="button primary header-quote"
              >
                {t(locale, getKey())}
                <ArrowUpRight size={17} />
              </Link>
            )}
            <button
              className="mobile-toggle"
              aria-label={t(locale, "navigation")}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
function getKey() {
  return "getQuote" as const;
}
export function FinalCTA() {
  const locale = useLocale();
  return (
    <section className="final-cta">
      <div className="container">
        <div>
          <span className="eyebrow">REDCORE EXPRESS</span>
          <h2>{t(locale, "finalTitle")}</h2>
          <p>{t(locale, "finalDesc")}</p>
        </div>
        {locale === "fr" ? (
          <Link className="button light" to="/demander-un-devis">
            {t(locale, "quote")}
            <ArrowUpRight size={18} />
          </Link>
        ) : (
          <Link className="button light" to="/$locale/demander-un-devis" params={{ locale }}>
            {t(locale, "quote")}
            <ArrowUpRight size={18} />
          </Link>
        )}
      </div>
    </section>
  );
}
export function SiteFooter({ settings }: { settings: ContactSettings }) {
  const locale = useLocale();
  const path = useLocation().pathname;
  const segments = path.split("/").filter(Boolean);
  const currentSection = segments[locale === "fr" ? 0 : 1] ?? "";
  const isCurrentSection = (section: string) => currentSection === section;
  const contact = getContactInfo(locale, settings);
  return (
    <footer>
      <div className="container footer-grid">
        <div className="footer-brand">
          <Brand locale={locale} />
          <p>{t(locale, "footerDesc")}</p>
          <div className="footer-icons">
            <Truck />
            <Package />
            <ShieldCheck />
          </div>
        </div>
        <div>
          <h4>{t(locale, "navigation")}</h4>
          {(
            [
              ["home", "/$locale", "/"],
              ["services", "/$locale/services", "/services"],
              ["about", "/$locale/a-propos", "/a-propos"],
              ["quote", "/$locale/demander-un-devis", "/demander-un-devis"],
            ] as const
          ).map(([key, localizedTo, frenchTo]) => {
            const section =
              key === "home"
                ? ""
                : key === "services"
                  ? "services"
                  : key === "about"
                    ? "a-propos"
                    : "demander-un-devis";
            const active = isCurrentSection(section);
            const linkProps = {
              activeOptions: { exact: true },
              className: active ? "footer-active" : undefined,
              "aria-current": active ? ("page" as const) : undefined,
            };
            return locale === "fr" ? (
              key === "home" ? (
                <Link key={key} to="/" {...linkProps}>
                  {t(locale, key)}
                </Link>
              ) : (
                <Link key={key} to={frenchTo} {...linkProps}>
                  {t(locale, key)}
                </Link>
              )
            ) : (
              <Link key={key} to={localizedTo} params={{ locale }} {...linkProps}>
                {t(locale, key)}
              </Link>
            );
          })}
        </div>
        <div>
          <h4>{t(locale, "transport")}</h4>
          {(["road", "sea", "air", "vehicles"] as const).map((key) => {
            const active = isCurrentSection("services");
            const linkProps = {
              activeOptions: { exact: true },
              className: active ? "footer-active" : undefined,
              "aria-current": active ? ("page" as const) : undefined,
            };
            return locale === "fr" ? (
              <Link key={key} to="/services" {...linkProps}>
                {t(locale, key)}
              </Link>
            ) : (
              <Link key={key} to="/$locale/services" params={{ locale }} {...linkProps}>
                {t(locale, key)}
              </Link>
            );
          })}
        </div>
        <div>
          <h4>{t(locale, "useful")}</h4>
          {locale === "fr" ? (
            <>
              <Link
                to="/suivre-mon-colis"
                activeOptions={{ exact: true }}
                className={isCurrentSection("suivre-mon-colis") ? "footer-active" : undefined}
                aria-current={isCurrentSection("suivre-mon-colis") ? "page" : undefined}
              >
                {t(locale, "tracking")}
              </Link>
              <Link
                to="/contact"
                activeOptions={{ exact: true }}
                className={isCurrentSection("contact") ? "footer-active" : undefined}
                aria-current={isCurrentSection("contact") ? "page" : undefined}
              >
                {t(locale, "contact")}
              </Link>
              <Link
                to="/avis"
                activeOptions={{ exact: true }}
                className={isCurrentSection("avis") ? "footer-active" : undefined}
                aria-current={isCurrentSection("avis") ? "page" : undefined}
              >
                {t(locale, "reviews")}
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/$locale/suivre-mon-colis"
                params={{ locale }}
                activeOptions={{ exact: true }}
                className={isCurrentSection("suivre-mon-colis") ? "footer-active" : undefined}
                aria-current={isCurrentSection("suivre-mon-colis") ? "page" : undefined}
              >
                {t(locale, "tracking")}
              </Link>
              <Link
                to="/$locale/contact"
                params={{ locale }}
                activeOptions={{ exact: true }}
                className={isCurrentSection("contact") ? "footer-active" : undefined}
                aria-current={isCurrentSection("contact") ? "page" : undefined}
              >
                {t(locale, "contact")}
              </Link>
              <Link
                to="/$locale/avis"
                params={{ locale }}
                activeOptions={{ exact: true }}
                className={isCurrentSection("avis") ? "footer-active" : undefined}
                aria-current={isCurrentSection("avis") ? "page" : undefined}
              >
                {t(locale, "reviews")}
              </Link>
            </>
          )}
        </div>
        <div>
          <h4>{t(locale, "contact")}</h4>
          <div className="footer-contact-list">
            <a className="footer-contact-item" href={`mailto:${contact.email}`}>
              <Mail size={15} />
              <span>{contact.email}</span>
            </a>
            <a className="footer-contact-item" href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}>
              <Phone size={15} />
              <span>{contact.phone}</span>
            </a>
            <div className="footer-contact-item">
              <MapPin size={15} />
              <span>{contact.address}</span>
            </div>
            <div className="footer-contact-item">
              <Clock size={15} />
              <span>{contact.hours}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} REDCORE EXPRESS. {t(locale, "rights")}
        </span>
        <div>
          {(["privacy", "terms", "cookies"] as const).map((key) =>
            locale === "fr" ? (
              <Link
                key={key}
                to={`/${key}`}
                activeOptions={{ exact: true }}
                className={isCurrentSection(key) ? "footer-active" : undefined}
                aria-current={isCurrentSection(key) ? "page" : undefined}
              >
                {t(locale, key)}
              </Link>
            ) : (
              <Link
                key={key}
                to="/$locale/$legal"
                params={{ locale, legal: key }}
                activeOptions={{ exact: true }}
                className={isCurrentSection(key) ? "footer-active" : undefined}
                aria-current={isCurrentSection(key) ? "page" : undefined}
              >
                {t(locale, key)}
              </Link>
            ),
          )}
          <CookiePreferencesButton locale={locale} />
        </div>
      </div>
    </footer>
  );
}

export function PublicLayout({
  settings,
  children,
}: {
  settings: ContactSettings;
  children: ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter settings={settings} />
      <FloatingLanguagePicker />
    </>
  );
}
