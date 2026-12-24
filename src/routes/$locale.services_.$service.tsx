import { createFileRoute, notFound } from "@tanstack/react-router";
import { categories } from "@/lib/platform";
import { localeOf, type Key } from "@/lib/i18n";
import { metadata } from "@/lib/metadata";
import { ServiceDetailPage } from "@/components/public-pages";
import { NotFoundPage } from "@/components/not-found-page";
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
  return (
    <ServiceDetailPage
      locale={localeOf(raw)}
      service={service as Parameters<typeof ServiceDetailPage>[0]["service"]}
    />
  );
}
