import { Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowUpRight, MessageSquareText } from "lucide-react";
import { CookiePreferencesButton } from "@/components/cookie-consent";
import {
  AboutPage,
  ContactDetails,
  ContactMap,
  EnquiryForm,
  PageBanner,
  ServicesPage,
} from "@/components/public-pages";
import { TrackingResults } from "@/routes/$locale.suivre-mon-colis";
import { getLegalContent, type LegalDocument } from "@/lib/legal-content";
import { t, type Key } from "@/lib/i18n";
import { contactSettingsOptions, settingsOptions } from "@/lib/queries";

export type FrenchPageSlug =
  | "contact"
  | "a-propos"
  | "services"
  | "demander-un-devis"
  | "avis"
  | "suivre-mon-colis"
  | LegalDocument;

type FrenchPageProps =
  | {
      slug: "suivre-mon-colis";
      code: string;
      onTrackingSearch: (code: string) => void;
    }
  | {
      slug: Exclude<FrenchPageSlug, "suivre-mon-colis">;
    };

export function FrenchPage(props: FrenchPageProps) {
  switch (props.slug) {
    case "contact":
      return <FrenchContactPage />;
    case "a-propos":
      return <AboutPage locale="fr" />;
    case "services":
      return <ServicesPage locale="fr" />;
    case "demander-un-devis":
      return (
        <>
          <PageBanner locale="fr" title="quoteTitle" description="quoteDesc" />
          <section className="section container">
            <EnquiryForm locale="fr" kind="quote" />
          </section>
        </>
      );
    case "avis":
      return <FrenchReviewsPage />;
    case "suivre-mon-colis":
      return <TrackingResults locale="fr" code={props.code} onSearch={props.onTrackingSearch} />;
    case "privacy":
    case "terms":
    case "cookies":
      return <FrenchLegalPage legal={props.slug} />;
  }
}

function FrenchContactPage() {
  const { data } = useSuspenseQuery(contactSettingsOptions());
  return (
    <>
      <PageBanner locale="fr" title="contactTitle" description="contactDesc" />
      <section className="section container contact-section">
        <div className="page-columns contact-columns">
          <ContactDetails locale="fr" settings={data.settings} />
          <EnquiryForm locale="fr" kind="contact" />
        </div>
        <ContactMap locale="fr" settings={data.settings} />
      </section>
    </>
  );
}

function FrenchReviewsPage() {
  return (
    <>
      <PageBanner locale="fr" title="reviewsTitle" description="reviewsDesc" />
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
                <h2>{t("fr", label)}</h2>
              </div>
              <p>{t("fr", text)}</p>
            </article>
          ))}
        </div>
        <div className="reviews-contact">
          <Link className="button primary" to="/contact">
            {t("fr", "reviewsContactCta")}
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

function FrenchLegalPage({ legal }: { legal: LegalDocument }) {
  const { data } = useSuspenseQuery(settingsOptions());
  const text = data.settings[legal] || getLegalContent("fr", legal);

  return (
    <>
      <PageBanner locale="fr" title={legal as Key} description="footerDesc" />
      <section className="section container">
        <article className="legal-document">
          {text
            .split(/\n\s*\n/)
            .map((block) => block.trim())
            .filter(Boolean)
            .map((block, index) => {
              const [heading, ...paragraph] = block.split("\n");
              const numberedHeading = heading?.match(/^(\d+)\.\s+(.+)$/);
              if (!numberedHeading) {
                return (
                  <p className="legal-text-block" key={`${index}-${heading}`}>
                    {block}
                  </p>
                );
              }

              return (
                <section className="legal-card" key={heading}>
                  <h2>
                    <span className="legal-card-number" aria-hidden="true">
                      {numberedHeading[1]?.padStart(2, "0")}
                    </span>
                    {numberedHeading[2]}
                  </h2>
                  <p>{paragraph.join("\n")}</p>
                </section>
              );
            })}
        </article>
        {legal === "cookies" && <CookiePreferencesButton locale="fr" />}
      </section>
    </>
  );
}
