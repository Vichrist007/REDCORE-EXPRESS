import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/public-pages";
import { localeOf } from "@/lib/i18n";
import { metadata } from "@/lib/metadata";
export const Route = createFileRoute("/$locale/a-propos")({
  head: ({ params }) => metadata(localeOf(params.locale), "about"),
  component: Page,
});
function Page() {
  const { locale } = Route.useParams();
  return <AboutPage locale={localeOf(locale)} />;
}
