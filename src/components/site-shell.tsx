import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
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
  return (
    <LanguagePicker
      locale={locale}
      floating
      onChange={(nextLocale) => {
        rememberLanguagePreference(nextLocale);
        const section = path.split("/")[2];
        if (section === "services" && path.split("/")[3]) {
          navigate({
            to: "/$locale/services/$service",
            params: { locale: nextLocale, service: path.split("/")[3] ?? "" },
          });
        } else if (
          section &&
          ["services", "a-propos", "contact", "demander-un-devis", "suivre-mon-colis"].includes(
            section,
          )
        ) {
          const destinations = {
            services: "/$locale/services",
            "a-propos": "/$locale/a-propos",
            contact: "/$locale/contact",
            "demander-un-devis": "/$locale/demander-un-devis",
            "suivre-mon-colis": "/$locale/suivre-mon-colis",
          } as const;
          navigate({
            to: destinations[section as keyof typeof destinations],
            params: { locale: nextLocale },
          });
        } else if (section) {
          navigate({
            to: "/$locale/$legal",
            params: { locale: nextLocale, legal: section },
          });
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
  const section = path.split("/")[2];
  const activeSection =
    section === "services"
      ? "services"
      : section === "a-propos"
        ? "about"
        : section === "suivre-mon-colis"
          ? "tracking"
          : section === "contact"
            ? "contact"
            : "home";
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
          <Brand />
          <nav
            aria-label={t(locale, "navigationLabel")}
            className={open ? "main-nav open" : "main-nav"}
          >
            {links.map(([k, to]) => (
              <Link
                key={k}
                to={to}
                params={{ locale }}
                activeOptions={{ exact: true }}
                className={k === activeSection ? "active" : ""}
                aria-current={k === activeSection ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {t(locale, k)}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <Link
              to="/$locale/demander-un-devis"
              params={{ locale }}
              className="button primary header-quote"
            >
              {t(locale, getKey())}
              <ArrowUpRight size={17} />
            </Link>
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
        <Link className="button light" to="/$locale/demander-un-devis" params={{ locale }}>
          {t(locale, "quote")}
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
export function SiteFooter({ settings }: { settings: ContactSettings }) {
  const locale = useLocale();
  const contact = getContactInfo(locale, settings);
  return (
    <footer>
      <div className="container footer-grid">
        <div className="footer-brand">
          <Brand />
          <p>{t(locale, "footerDesc")}</p>
          <div className="footer-icons">
            <Truck />
            <Package />
            <ShieldCheck />
          </div>
        </div>
        <div>
          <h4>{t(locale, "navigation")}</h4>
          {[
            ["home", "/$locale"],
            ["services", "/$locale/services"],
            ["about", "/$locale/a-propos"],
            ["quote", "/$locale/demander-un-devis"],
          ].map(([k, to]) => (
            <Link key={k} to={to ?? "/$locale"} params={{ locale }}>
              {t(locale, k as "home")}
            </Link>
          ))}
        </div>
        <div>
          <h4>{t(locale, "transport")}</h4>
          {(["road", "sea", "air", "vehicles"] as const).map((k) => (
            <Link key={k} to="/$locale/services" params={{ locale }}>
              {t(locale, k)}
            </Link>
          ))}
        </div>
        <div>
          <h4>{t(locale, "useful")}</h4>
          <Link to="/$locale/suivre-mon-colis" params={{ locale }}>
            {t(locale, "tracking")}
          </Link>
          <Link to="/$locale/contact" params={{ locale }}>
            {t(locale, "contact")}
          </Link>
          <Link to="/$locale/avis" params={{ locale }}>
            {t(locale, "reviews")}
          </Link>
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
          {(["privacy", "terms", "cookies"] as const).map((k) => (
            <Link key={k} to="/$locale/$legal" params={{ locale, legal: k }}>
              {t(locale, k)}
            </Link>
          ))}
          <CookiePreferencesButton locale={locale} />
        </div>
      </div>
    </footer>
  );
}
