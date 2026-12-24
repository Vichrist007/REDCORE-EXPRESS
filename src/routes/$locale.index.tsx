import { createFileRoute, redirect } from "@tanstack/react-router";
import { Home } from "@/components/home";
import { localeOf } from "@/lib/i18n";
import { metadata } from "@/lib/metadata";
export const Route = createFileRoute("/$locale/")({
  beforeLoad: ({ params }) => {
    if (params.locale === "fr") throw redirect({ to: "/" });
  },
  head: ({ params }) => metadata(localeOf(params.locale)),
  component: Page,
});
function Page() {
  const { locale } = Route.useParams();
  return <Home locale={localeOf(locale)} />;
}
