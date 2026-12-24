import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { localeOf } from "@/lib/i18n";
import { getPreferredLanguage } from "@/lib/cookie-consent";
import { Home } from "@/components/home";
import { metadata } from "@/lib/metadata";
export const Route = createFileRoute("/")({ head: () => metadata("fr"), component: Page });

function Page() {
  const navigate = useNavigate();
  useEffect(() => {
    navigate({
      to: "/$locale",
      params: { locale: localeOf(getPreferredLanguage()) },
      replace: true,
    });
  }, [navigate]);
  return <Home locale="fr" />;
}
