import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { adminOptions, type AdminTab } from "@/lib/admin-queries";
import { AdminPage } from "@/components/admin";
import { PageProblem } from "@/components/public-pages";
export const Route = createFileRoute("/_authenticated/admin/dashboard")({
  validateSearch: z.object({
    tab: z.string().optional(),
    customer: z.string().optional(),
    q: z.string().optional(),
    page: z.number().optional(),
    status: z.string().optional(),
    sort: z.string().optional(),
  }),
  loaderDeps: ({ search }) => ({
    customer: search.customer,
    tab: search.tab ?? "dashboard",
    q: search.q ?? "",
    page: Math.max(1, Math.floor(search.page ?? 1)),
    status: search.status ?? "",
    sort: search.sort === "oldest" ? ("oldest" as const) : ("newest" as const),
  }),
  loader: ({ context, deps }) =>
    context.queryClient.ensureQueryData(
      adminOptions(
        [
          "dashboard",
          "shipments",
          "codes",
          "customers",
          "quotes",
          "messages",
          "users",
          "settings",
          "profile",
          "notifications",
        ].includes(deps.tab)
          ? (deps.tab as AdminTab)
          : "dashboard",
        deps.q,
        deps.page,
        deps.status,
        deps.sort,
        deps.customer,
      ),
    ),
  head: () => ({
    meta: [
      { title: "Administration | REDCORE EXPRESS" },
      { name: "description", content: "Gestion sécurisée des expéditions REDCORE EXPRESS." },
      { name: "robots", content: "noindex,nofollow" },
      { property: "og:title", content: "REDCORE EXPRESS Administration" },
      { property: "og:description", content: "Gestion sécurisée des expéditions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <AdminPage />,
  errorComponent: () => <PageProblem />,
  notFoundComponent: () => <PageProblem />,
});
