import { createFileRoute } from "@tanstack/react-router";
import { ReviewsPage } from "@/components/public-pages";
import { localeOf } from "@/lib/i18n";
import { metadata } from "@/lib/metadata";

export const Route = createFileRoute("/$locale/avis")({
  head: ({ params }) => metadata(localeOf(params.locale), "reviews"),
  component: Page,
});

function Page() {
  const { locale } = Route.useParams();
  return <ReviewsPage locale={localeOf(locale)} />;
}
