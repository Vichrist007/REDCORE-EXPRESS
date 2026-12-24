import { createFileRoute, Outlet } from "@tanstack/react-router";
import { PublicLayout } from "@/components/site-shell";
import { contactSettingsOptions } from "@/lib/queries";

export const Route = createFileRoute("/_french")({
  loader: ({ context }) => context.queryClient.ensureQueryData(contactSettingsOptions()),
  component: FrenchLayout,
});

function FrenchLayout() {
  const { settings } = Route.useLoaderData();
  return (
    <PublicLayout settings={settings}>
      <Outlet />
    </PublicLayout>
  );
}
