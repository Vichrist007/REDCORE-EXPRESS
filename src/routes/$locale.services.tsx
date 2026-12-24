import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/public-pages";
import { localeOf } from "@/lib/i18n";
import { metadata } from "@/lib/metadata";
export const Route = createFileRoute("/$locale/services")({
  head: ({ params }) => metadata(localeOf(params.locale), "services"),
  component: Page,
});
function Page() {
  const { locale } = Route.useParams();
  return <ServicesPage locale={localeOf(locale)} />;
}
