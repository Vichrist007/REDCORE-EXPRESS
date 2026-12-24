import { createFileRoute } from "@tanstack/react-router";
import { FrenchPage } from "@/components/french-pages";
import { metadata } from "@/lib/metadata";

export const Route = createFileRoute("/_french/avis")({
  head: () => metadata("fr", "reviews"),
  component: () => <FrenchPage slug="avis" />,
});
