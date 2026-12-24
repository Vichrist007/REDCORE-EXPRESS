import { createFileRoute, Outlet, notFound, redirect } from "@tanstack/react-router";
import { PublicLayout } from "@/components/site-shell";
import { locales } from "@/lib/i18n";
import { contactSettingsOptions } from "@/lib/queries";
export const Route = createFileRoute("/$locale")({
  beforeLoad: ({ params, location }) => {
    if (!locales.some((l) => l === params.locale)) throw notFound();
    if (params.locale === "fr") {
      const path = location.pathname.replace(/^\/fr(?=\/|$)/, "") || "/";
      throw redirect({ href: `${path}${location.searchStr}${location.hash}` });
    }
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(contactSettingsOptions()),
  component: Layout,
});
function Layout() {
  const { settings } = Route.useLoaderData();
  return (
    <PublicLayout settings={settings}>
      <Outlet />
    </PublicLayout>
  );
}
