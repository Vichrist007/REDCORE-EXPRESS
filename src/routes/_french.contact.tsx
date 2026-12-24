import { createFileRoute } from "@tanstack/react-router";
import { FrenchPage } from "@/components/french-pages";
import { metadata } from "@/lib/metadata";

export const Route = createFileRoute("/_french/contact")({
  head: () => metadata("fr", "contact"),
  component: () => <FrenchPage slug="contact" />,
});
