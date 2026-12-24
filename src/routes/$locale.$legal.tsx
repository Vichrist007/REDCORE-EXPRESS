import { createFileRoute, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PageBanner, PageProblem } from "@/components/public-pages";
import { NotFoundPage } from "@/components/not-found-page";
import { localeOf, type Key } from "@/lib/i18n";
import { metadata } from "@/lib/metadata";
import { settingsOptions } from "@/lib/queries";
import { CookiePreferencesButton } from "@/components/cookie-consent";
import { getLegalContent, type LegalDocument } from "@/lib/legal-content";
export const Route = createFileRoute("/$locale/$legal")({
  beforeLoad: ({ params }) => {
    if (!["privacy", "terms", "cookies"].includes(params.legal)) throw notFound();
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(settingsOptions()),
  head: ({ params }) => metadata(localeOf(params.locale), params.legal as Key),
  component: Page,
  errorComponent: () => <PageProblem />,
  notFoundComponent: () => <NotFoundPage />,
});
function Page() {
  const { locale: raw, legal } = Route.useParams();
  const locale = localeOf(raw);
  const { data } = useSuspenseQuery(settingsOptions());
  const document = legal as LegalDocument;
  const text = data.settings[document] || getLegalContent(locale, document);
  return (
    <>
      <PageBanner locale={locale} title={legal as Key} description="footerDesc" />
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
        {legal === "cookies" && <CookiePreferencesButton locale={locale} />}
      </section>
    </>
  );
}
