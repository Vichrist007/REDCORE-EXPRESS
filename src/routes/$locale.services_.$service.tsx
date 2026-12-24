import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { categories } from "@/lib/platform";
import { localeOf, t, type Key } from "@/lib/i18n";
import { metadata } from "@/lib/metadata";
import { cargoImages } from "@/components/home";
import { PageBanner } from "@/components/public-pages";
import { NotFoundPage } from "@/components/not-found-page";
import { FinalCTA } from "@/components/site-shell";
import { ArrowUpRight, Check } from "lucide-react";
export const Route = createFileRoute("/$locale/services_/$service")({
  beforeLoad: ({ params }) => {
    if (!categories.some((c) => c === params.service)) throw notFound();
  },
  head: ({ params }) => metadata(localeOf(params.locale), params.service as Key),
  component: Page,
  notFoundComponent: () => <NotFoundPage />,
});
function Page() {
  const { locale: raw, service } = Route.useParams();
  const locale = localeOf(raw);
  return (
    <>
      <PageBanner locale={locale} title={service as Key} description="freightDesc" />
      <section className="section container page-columns">
        <img
          src={cargoImages[service as keyof typeof cargoImages]}
          alt={t(locale, service as Key)}
          className="about-image"
          width={512}
          height={512}
          fetchPriority="high"
        />
        <div>
          <span className="eyebrow">REDCORE EXPRESS</span>
          <h2>{t(locale, service as Key)}</h2>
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
          <Link
            className="button primary"
            style={{ marginTop: 25 }}
            to="/$locale/demander-un-devis"
            params={{ locale }}
          >
            {t(locale, "quote")}
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
