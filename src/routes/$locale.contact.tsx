import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import {
  PageBanner,
  EnquiryForm,
  ContactDetails,
  ContactMap,
  PageProblem,
} from "@/components/public-pages";
import { NotFoundPage } from "@/components/not-found-page";
import { localeOf } from "@/lib/i18n";
import { metadata } from "@/lib/metadata";
import { contactSettingsOptions } from "@/lib/queries";
export const Route = createFileRoute("/$locale/contact")({
  loader: ({ context }) => context.queryClient.ensureQueryData(contactSettingsOptions()),
  head: ({ params }) => metadata(localeOf(params.locale), "contact"),
  component: Page,
  errorComponent: () => <PageProblem />,
  notFoundComponent: () => <NotFoundPage />,
});
function Page() {
  const { locale: raw } = Route.useParams();
  const locale = localeOf(raw);
  const { data } = useSuspenseQuery(contactSettingsOptions());
  return (
    <>
      <PageBanner locale={locale} title="contactTitle" description="contactDesc" />
      <section className="section container contact-section">
        <div className="page-columns contact-columns">
          <ContactDetails locale={locale} settings={data.settings} />
          <EnquiryForm locale={locale} kind="contact" />
        </div>
        <ContactMap locale={locale} settings={data.settings} />
      </section>
    </>
  );
}
