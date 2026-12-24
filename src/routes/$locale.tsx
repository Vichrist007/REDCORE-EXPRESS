import { createFileRoute, Outlet, notFound } from "@tanstack/react-router";
import { FloatingLanguagePicker, SiteHeader, SiteFooter } from "@/components/site-shell";
import { locales } from "@/lib/i18n";
import { contactSettingsOptions } from "@/lib/queries";
export const Route = createFileRoute("/$locale")({
  beforeLoad: ({ params }) => {
    if (!locales.some((l) => l === params.locale)) throw notFound();
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(contactSettingsOptions()),
  component: Layout,
});
function Layout() {
  const { settings } = Route.useLoaderData();
  return (
    <>
      <SiteHeader />
      <main>
        <Outlet />
      </main>
      <SiteFooter settings={settings} />
      <FloatingLanguagePicker />
    </>
  );
}
