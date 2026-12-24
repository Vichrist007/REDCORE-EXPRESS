import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, MessageSquareText } from "lucide-react";
import { PageBanner } from "@/components/public-pages";
import { localeOf, t } from "@/lib/i18n";
import { metadata } from "@/lib/metadata";

export const Route = createFileRoute("/$locale/avis")({
  head: ({ params }) => metadata(localeOf(params.locale), "reviews"),
  component: Page,
});

function Page() {
  const { locale: raw } = Route.useParams();
  const locale = localeOf(raw);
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
          <Link className="button primary" to="/$locale/contact" params={{ locale }}>
            {t(locale, "reviewsContactCta")}
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
