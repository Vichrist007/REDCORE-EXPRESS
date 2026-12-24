import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { FrenchPage } from "@/components/french-pages";
import { metadata } from "@/lib/metadata";
import { trackingOptions } from "@/lib/queries";

export const Route = createFileRoute("/_french/suivre-mon-colis")({
  validateSearch: z.object({ code: z.string().optional() }),
  loaderDeps: ({ search }) => ({ code: search.code ?? "" }),
  loader: ({ context, deps }) => context.queryClient.ensureQueryData(trackingOptions(deps.code)),
  head: () => metadata("fr", "tracking"),
  component: FrenchTrackingPage,
});

function FrenchTrackingPage() {
  const { code = "" } = Route.useSearch();
  const navigate = Route.useNavigate();

  return (
    <FrenchPage
      slug="suivre-mon-colis"
      code={code}
      onTrackingSearch={(nextCode) => navigate({ search: { code: nextCode } })}
    />
  );
}
