import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import {
  ArrowUpRight,
  Check,
  CheckCircle,
  Clock,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { t, type Locale, type Key } from "@/lib/i18n";
import { getContactInfo, type ContactSettings } from "@/lib/contact-info";
import { categories } from "@/lib/platform";
import { getEnquiryChallenge, submitEnquiry } from "@/lib/enquiries.functions";
import { FinalCTA, useLocale } from "./site-shell";
import { cargoImages, ServiceCards, FreightCards, modeImages } from "./home";
export function PageBanner({
  locale,
  title,
  description,
}: {
  locale: Locale;
  title: Key;
  description: Key;
}) {
  return (
    <section className="page-banner">
      <div className="container">
        <span className="eyebrow">REDCORE EXPRESS / {t(locale, title)}</span>
        <h1>{t(locale, title)}</h1>
        <p>{t(locale, description)}</p>
      </div>
    </section>
  );
}
export function Field({
  locale,
  label,
  name,
  type = "text",
  placeholder,
  required = false,
  defaultValue = "",
  full = false,
}: {
  locale: Locale;
  label: Key;
  name: string;
  type?: string;
  placeholder?: Key;
  required?: boolean;
  defaultValue?: string | number;
  full?: boolean;
}) {
  return (
    <label className={`field ${full ? "full-field" : ""}`}>
      <span>
        {t(locale, label)} {required ? "*" : ""}
      </span>
      {type === "textarea" ? (
        <textarea
          name={name}
          required={required}
          defaultValue={defaultValue}
          placeholder={placeholder ? t(locale, placeholder) : undefined}
          maxLength={5000}
        />
      ) : (
        <input
          type={type}
          name={name}
          required={required}
          defaultValue={defaultValue}
          placeholder={placeholder ? t(locale, placeholder) : undefined}
          {...(type === "number" ? { min: 0, max: 1000000, step: "any" } : {})}
          maxLength={type === "email" ? 254 : 200}
        />
      )}
    </label>
  );
}
export function Choice({
  locale,
  label,
  name,
  options,
  defaultValue,
}: {
  locale: Locale;
  label: Key;
  name: string;
  options: readonly string[];
  defaultValue?: string;
}) {
  return (
    <label className="field">
      <span>{t(locale, label)}</span>
      <Select name={name} defaultValue={defaultValue ?? options[0] ?? ""}>
        <SelectTrigger aria-label={t(locale, label)}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((k) => (
            <SelectItem value={k} key={k}>
              {t(locale, k as Key)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </label>
  );
}
export function EnquiryForm({ locale, kind }: { locale: Locale; kind: "quote" | "contact" }) {
  const submit = useServerFn(submitEnquiry);
  const getChallenge = useServerFn(getEnquiryChallenge);
  const [success, setSuccess] = useState(false);
  const [notificationFailed, setNotificationFailed] = useState(false);
  const [challenge, setChallenge] = useState("");
  useEffect(() => {
    let active = true;
    getChallenge({}).then((result) => {
      if (active) setChallenge(result.challenge);
    });
    return () => {
      active = false;
    };
  }, [getChallenge]);
  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (r) => {
      setSuccess(r.ok);
      setNotificationFailed(r.ok && !r.notificationSent);
    },
  });
  return (
    <form
      className="page-form"
      onSubmit={(e) => {
        e.preventDefault();
        const values = Object.fromEntries(new FormData(e.currentTarget));
        mutation.mutate({ data: { ...values, kind, challenge } as never });
      }}
    >
      <div className="form-grid">
        <Field
          locale={locale}
          label="name"
          name="full_name"
          placeholder="namePlaceholder"
          required
        />
        <Field
          locale={locale}
          label="email"
          name="email"
          type="email"
          placeholder="emailPlaceholder"
          required
        />
        <Field
          locale={locale}
          label="phone"
          name="phone"
          type="tel"
          placeholder="phonePlaceholder"
        />
        {kind === "contact" ? (
          <>
            <Field
              locale={locale}
              label="subject"
              name="subject"
              placeholder="subjectPlaceholder"
              required
            />
            <Field
              locale={locale}
              label="message"
              name="message"
              type="textarea"
              placeholder="messagePlaceholder"
              required
              full
            />
          </>
        ) : (
          <>
            <Field
              locale={locale}
              label="originCountry"
              name="origin_country"
              placeholder="originCountryPlaceholder"
              required
            />
            <Field
              locale={locale}
              label="originCity"
              name="origin_city"
              placeholder="originCityPlaceholder"
              required
            />
            <Field
              locale={locale}
              label="destinationCountry"
              name="destination_country"
              placeholder="destinationCountryPlaceholder"
              required
            />
            <Field
              locale={locale}
              label="destinationCity"
              name="destination_city"
              placeholder="destinationCityPlaceholder"
              required
            />
            <Choice locale={locale} label="category" name="category" options={categories} />
            <Choice locale={locale} label="method" name="method" options={["road", "sea", "air"]} />
            <Field
              locale={locale}
              label="weight"
              name="weight"
              type="number"
              placeholder="weightPlaceholder"
            />
            <Field
              locale={locale}
              label="dimensions"
              name="dimensions"
              placeholder="dimensionsPlaceholder"
            />
            <Field locale={locale} label="desiredDate" name="desired_date" type="date" />
            <Field
              locale={locale}
              label="description"
              name="description"
              type="textarea"
              placeholder="descriptionPlaceholder"
              required
              full
            />
            <Field
              locale={locale}
              label="additional"
              name="additional_information"
              type="textarea"
              placeholder="additionalPlaceholder"
              full
            />
          </>
        )}
      </div>
      <div className="form-actions">
        <button
          className="button primary"
          disabled={mutation.isPending || success || !challenge}
          type="submit"
        >
          {t(locale, mutation.isPending ? "loading" : kind === "quote" ? "sendQuote" : "send")}
          <ArrowUpRight size={18} />
        </button>
      </div>
      {success && (
        <div role="status" className="success-message">
          <CheckCircle size={20} />
          {t(locale, "success")}
        </div>
      )}
      {notificationFailed && (
        <p role="alert" className="error-message">
          {t(locale, "emailNotificationFailed")}
        </p>
      )}
      {(mutation.isError || (mutation.isSuccess && !success)) && (
        <p role="alert" className="error-message">
          {t(locale, "error")}
        </p>
      )}
    </form>
  );
}
export function ServicesPage({ locale }: { locale: Locale }) {
  return (
    <>
      <PageBanner locale={locale} title="services" description="partnerDesc" />
      <section className="section container">
        <ServiceCards locale={locale} detailed />
        <div className="section">
          <span className="eyebrow">{t(locale, "freight")}</span>
          <h2>{t(locale, "moreParcels")}</h2>
          <p className="section-desc">{t(locale, "freightDesc")}</p>
          <FreightCards locale={locale} />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
export function AboutPage({ locale }: { locale: Locale }) {
  return (
    <>
      <PageBanner locale={locale} title="aboutTitle" description="aboutDesc" />
      <section className="section container">
        <div className="page-columns">
          <div>
            <span className="eyebrow">{t(locale, "tagline")}</span>
            <h2>{t(locale, "partner")}</h2>
            <p className="section-desc">{t(locale, "aboutDesc")}</p>
            {locale === "fr" ? (
              <Link className="button primary" to="/demander-un-devis" style={{ marginTop: 25 }}>
                {t(locale, "quote")}
                <ArrowUpRight size={18} />
              </Link>
            ) : (
              <Link
                className="button primary"
                to="/$locale/demander-un-devis"
                params={{ locale }}
                style={{ marginTop: 25 }}
              >
                {t(locale, "quote")}
                <ArrowUpRight size={18} />
              </Link>
            )}
          </div>
          <img
            className="about-image"
            src={modeImages.road}
            alt={t(locale, "road")}
            width={600}
            height={350}
          />
        </div>
        <div className="value-grid">
          {(["mission", "vision", "values"] as const).map((k) => (
            <div key={k}>
              <span className="eyebrow">REDCORE EXPRESS</span>
              <h3>{t(locale, k)}</h3>
              <p>{t(locale, `${k}Desc`)}</p>
            </div>
          ))}
        </div>
      </section>
      <FinalCTA />
    </>
  );
}

export function ReviewsPage({ locale }: { locale: Locale }) {
  return (
    <>
      <PageBanner locale={locale} title="reviewsTitle" description="reviewsDesc" />
      <section className="section container reviews-section">
        <div className="reviews-grid">
          {(
            [
              ["reviewPositiveLabel", "reviewPositiveText"],
              ["reviewConstructiveLabel", "reviewConstructiveText"],
              ["reviewBalancedLabel", "reviewBalancedText"],
              ["reviewCommunicationLabel", "reviewCommunicationText"],
              ["reviewQuoteLabel", "reviewQuoteText"],
              ["reviewPickupLabel", "reviewPickupText"],
              ["reviewTrackingLabel", "reviewTrackingText"],
              ["reviewProfessionalismLabel", "reviewProfessionalismText"],
              ["reviewRecommendationLabel", "reviewRecommendationText"],
            ] as const
          ).map(([label, text]) => (
            <article className="review-card" key={label}>
              <div className="review-card-label">
                <MessageSquareText size={18} aria-hidden="true" />
                <h2>{t(locale, label)}</h2>
              </div>
              <p>{t(locale, text)}</p>
            </article>
          ))}
        </div>
        <div className="reviews-contact">
          {locale === "fr" ? (
            <Link className="button primary" to="/contact">
              {t(locale, "reviewsContactCta")}
              <ArrowUpRight size={18} />
            </Link>
          ) : (
            <Link className="button primary" to="/$locale/contact" params={{ locale }}>
              {t(locale, "reviewsContactCta")}
              <ArrowUpRight size={18} />
            </Link>
          )}
        </div>
      </section>
    </>
  );
}

export function ServiceDetailPage({
  locale,
  service,
}: {
  locale: Locale;
  service: keyof typeof cargoImages;
}) {
  return (
    <>
      <PageBanner locale={locale} title={service} description="freightDesc" />
      <section className="section container page-columns">
        <img
          src={cargoImages[service]}
          alt={t(locale, service)}
          className="about-image"
          width={512}
          height={512}
          fetchPriority="high"
        />
        <div>
          <span className="eyebrow">REDCORE EXPRESS</span>
          <h2>{t(locale, service)}</h2>
          <p className="section-desc">{t(locale, "freightDesc")}</p>
          <ul className="service-features service-detail-features">
            {(["secure", "personal", "multimodal"] as const).map((key) => (
              <li key={key}>
                <Check size={16} aria-hidden="true" />
                <span>{t(locale, key)}</span>
              </li>
            ))}
          </ul>
          <p className="section-desc">{t(locale, "coverageNote")}</p>
          {locale === "fr" ? (
            <Link className="button primary" style={{ marginTop: 25 }} to="/demander-un-devis">
              {t(locale, "quote")}
              <ArrowUpRight size={18} />
            </Link>
          ) : (
            <Link
              className="button primary"
              style={{ marginTop: 25 }}
              to="/$locale/demander-un-devis"
              params={{ locale }}
            >
              {t(locale, "quote")}
              <ArrowUpRight size={18} />
            </Link>
          )}
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
export function ContactDetails({
  locale,
  settings,
}: {
  locale: Locale;
  settings: ContactSettings;
}) {
  const contact = getContactInfo(locale, settings);
  return (
    <div className="contact-info-card">
      <span className="eyebrow">REDCORE EXPRESS</span>
      <h2>{t(locale, "contactDetailsTitle")}</h2>
      <div className="contact-info-list">
        <div className="contact-info-item">
          <span className="contact-info-icon">
            <Mail size={18} />
          </span>
          <div>
            <span>{t(locale, "email")}</span>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </div>
        <div className="contact-info-item">
          <span className="contact-info-icon">
            <Phone size={18} />
          </span>
          <div>
            <span>{t(locale, "phone")}</span>
            <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}>{contact.phone}</a>
          </div>
        </div>
        <div className="contact-info-item">
          <span className="contact-info-icon">
            <MapPin size={18} />
          </span>
          <div>
            <span>{t(locale, "address")}</span>
            <p>{contact.address}</p>
          </div>
        </div>
        <div className="contact-info-item">
          <span className="contact-info-icon">
            <Clock size={18} />
          </span>
          <div>
            <span>{t(locale, "hours")}</span>
            <p>{contact.hours}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
export function ContactMap({ locale, settings }: { locale: Locale; settings: ContactSettings }) {
  const { address } = getContactInfo(locale, settings);
  const mapQuery = encodeURIComponent(address);
  return (
    <div className="contact-map-card">
      <div className="contact-map-heading">
        <div>
          <span className="eyebrow">REDCORE EXPRESS</span>
          <h3>{t(locale, "contactMapTitle")}</h3>
        </div>
        <a
          className="contact-map-link"
          href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}&hl=${locale}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t(locale, "contactMapLink")} <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="contact-map-frame">
        <iframe
          title={t(locale, "contactMapFrame")}
          src={`https://maps.google.com/maps?q=${mapQuery}&output=embed&hl=${locale}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          allowFullScreen
        />
      </div>
      <p className="contact-map-note">{t(locale, "contactMapDescription")}</p>
    </div>
  );
}
export function PageProblem({ children }: { children?: ReactNode }) {
  const locale = useLocale();
  return (
    <div className="section container">
      <h2>{children ?? t(locale, "error")}</h2>
      <Link className="button primary" to="/">
        REDCORE EXPRESS
      </Link>
    </div>
  );
}
