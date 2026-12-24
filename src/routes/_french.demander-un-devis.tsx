import { createFileRoute } from "@tanstack/react-router";
import { FrenchPage } from "@/components/french-pages";
import { metadata } from "@/lib/metadata";

export const Route = createFileRoute("/_french/demander-un-devis")({
  head: () => metadata("fr", "quote"),
  component: () => <FrenchPage slug="demander-un-devis" />,
});
