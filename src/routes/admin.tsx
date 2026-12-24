import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/admin")({
  beforeLoad: () => {
    throw redirect({ to: "/admin/dashboard" });
  },
  head: () => ({
    meta: [
      { title: "Administration | REDCORE EXPRESS" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: () => null,
});
