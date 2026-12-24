import { createFileRoute } from "@tanstack/react-router";
import { FrenchPage } from "@/components/french-pages";
import { metadata } from "@/lib/metadata";
import { settingsOptions } from "@/lib/queries";

export const Route = createFileRoute("/_french/cookies")({
  loader: ({ context }) => context.queryClient.ensureQueryData(settingsOptions()),
  head: () => metadata("fr", "cookies"),
  component: () => <FrenchPage slug="cookies" />,
});
