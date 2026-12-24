import { createFileRoute } from "@tanstack/react-router";
import { FrenchPage } from "@/components/french-pages";
import { metadata } from "@/lib/metadata";
import { settingsOptions } from "@/lib/queries";

export const Route = createFileRoute("/_french/privacy")({
  loader: ({ context }) => context.queryClient.ensureQueryData(settingsOptions()),
  head: () => metadata("fr", "privacy"),
  component: () => <FrenchPage slug="privacy" />,
});
