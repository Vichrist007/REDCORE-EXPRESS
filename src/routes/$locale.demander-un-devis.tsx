import { createFileRoute } from "@tanstack/react-router";
import { PageBanner, EnquiryForm } from "@/components/public-pages";
import { localeOf } from "@/lib/i18n";
import { metadata } from "@/lib/metadata";
export const Route = createFileRoute("/$locale/demander-un-devis")({
  head: ({ params }) => metadata(localeOf(params.locale), "quote"),
  component: Page,
});
function Page() {
  const { locale: raw } = Route.useParams();
  const locale = localeOf(raw);
  return (
    <>
      <PageBanner locale={locale} title="quoteTitle" description="quoteDesc" />
      <section className="section container">
        <EnquiryForm locale={locale} kind="quote" />
      </section>
    </>
  );
}
