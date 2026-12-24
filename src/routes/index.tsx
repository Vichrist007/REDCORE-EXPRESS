import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { localeOf } from "@/lib/i18n";
import { getPreferredLanguage } from "@/lib/cookie-consent";
import { Home } from "@/components/home";
import { FloatingLanguagePicker, SiteFooter, SiteHeader } from "@/components/site-shell";
import { metadata } from "@/lib/metadata";
import { contactSettingsOptions } from "@/lib/queries";
export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(contactSettingsOptions()),
  head: () => metadata("fr"),
  component: Page,
});

function Page() {
  const navigate = useNavigate();
  const { settings } = Route.useLoaderData();
  useEffect(() => {
    const preferredLocale = localeOf(getPreferredLanguage());
    if (preferredLocale !== "fr") {
      navigate({
        to: "/$locale",
        params: { locale: preferredLocale },
        replace: true,
      });
    }
  }, [navigate]);
  return (
    <>
      <SiteHeader />
      <main>
        <Home locale="fr" />
      </main>
      <SiteFooter settings={settings} />
      <FloatingLanguagePicker />
    </>
  );
}
