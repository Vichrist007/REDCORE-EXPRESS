import { createFileRoute } from "@tanstack/react-router";
import { FrenchPage } from "@/components/french-pages";
import { metadata } from "@/lib/metadata";

export const Route = createFileRoute("/_french/a-propos")({
  head: () => metadata("fr", "about"),
  component: () => <FrenchPage slug="a-propos" />,
});
