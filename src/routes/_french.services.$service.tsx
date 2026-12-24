import { createFileRoute, notFound } from "@tanstack/react-router";
import { NotFoundPage } from "@/components/not-found-page";
import { ServiceDetailPage } from "@/components/public-pages";
import { categories } from "@/lib/platform";
import { metadata } from "@/lib/metadata";

export const Route = createFileRoute("/_french/services/$service")({
  beforeLoad: ({ params }) => {
    if (!categories.some((category) => category === params.service)) throw notFound();
  },
  head: ({ params }) =>
    metadata("fr", params.service as Parameters<typeof ServiceDetailPage>[0]["service"]),
  component: FrenchServicePage,
  notFoundComponent: () => <NotFoundPage />,
});

function FrenchServicePage() {
  const { service } = Route.useParams();
  return (
    <ServiceDetailPage
      locale="fr"
      service={service as Parameters<typeof ServiceDetailPage>[0]["service"]}
    />
  );
}
