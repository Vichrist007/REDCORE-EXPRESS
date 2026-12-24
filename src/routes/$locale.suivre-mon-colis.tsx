import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { z } from "zod";
import { Package, ArrowRight } from "lucide-react";
import { PageBanner, PageProblem } from "@/components/public-pages";
import { NotFoundPage } from "@/components/not-found-page";
import { localeOf, t, type Key } from "@/lib/i18n";
import { metadata } from "@/lib/metadata";
import { trackingOptions } from "@/lib/queries";
import { shipmentStatuses } from "@/lib/platform";
export const Route = createFileRoute("/$locale/suivre-mon-colis")({
  validateSearch: z.object({ code: z.string().optional() }),
  loaderDeps: ({ search }) => ({ code: search.code ?? "" }),
  loader: ({ context, deps }) => context.queryClient.ensureQueryData(trackingOptions(deps.code)),
  head: ({ params }) => metadata(localeOf(params.locale), "tracking"),
  component: Page,
  errorComponent: () => <PageProblem />,
  notFoundComponent: () => <NotFoundPage />,
});
type Tracking = {
  tracking_code: string;
  category: Key;
  method: Key;
  status: Key;
  origin_country: string;
  origin_city: string;
  destination_country: string;
  destination_city: string;
  current_location: string;
  estimated_delivery: string | null;
  created_at: string;
  history: { status: Key; location: string; created_at: string; description: string }[];
};
function Page() {
  const { locale: raw } = Route.useParams();
  const locale = localeOf(raw);
  const { code = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [input, setInput] = useState(code);
  const { data, isFetching } = useSuspenseQuery(trackingOptions(code));
  const shipment = data.shipment as unknown as Tracking | null;
  return (
    <>
      <PageBanner locale={locale} title="trackingTitle" description="trackingDesc" />
      <section className="section container">
        <div className="tracking-guide">
          <div className="tracking-guide-intro">
            <span className="tracking-guide-icon" aria-hidden="true">
              <Package size={22} />
            </span>
            <div>
              <h2>{t(locale, "trackingHowTitle")}</h2>
              <p>{t(locale, "trackingHowDescription")}</p>
            </div>
          </div>
          <ol className="tracking-guide-steps">
            {(["trackingStepCode", "trackingStepSearch", "trackingStepDetails"] as const).map(
              (key, index) => (
                <li key={key}>
                  <span className="tracking-guide-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p>{t(locale, key)}</p>
                </li>
              ),
            )}
          </ol>
        </div>
        <form
          className="tracking-form tracking-page-form"
          onSubmit={(e) => {
            e.preventDefault();
            navigate({ search: { code: input.trim() } });
          }}
        >
          <Package size={21} />
          <input
            aria-label={t(locale, "code")}
            required
            maxLength={80}
            placeholder={t(locale, "trackingPlaceholder")}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className="button primary" disabled={isFetching} type="submit">
            {t(locale, "track")}
            <ArrowRight size={18} />
          </button>
        </form>
        {code && !shipment && (
          <p role="status" className="error-message" style={{ textAlign: "center" }}>
            {t(locale, "notFound")}
          </p>
        )}
        {shipment && (
          <article className="tracking-result">
            <div className="tracking-result-header">
              <h2>{shipment.tracking_code}</h2>
              <span className="status-pill">{t(locale, shipment.status)}</span>
            </div>
            <div className="tracking-facts">
              {(
                [
                  ["origin", `${shipment.origin_city}, ${shipment.origin_country}`],
                  ["destination", `${shipment.destination_city}, ${shipment.destination_country}`],
                  ["location", shipment.current_location || "—"],
                  ["category", t(locale, shipment.category)],
                  ["method", t(locale, shipment.method)],
                  [
                    "estimated",
                    shipment.estimated_delivery
                      ? new Date(shipment.estimated_delivery).toLocaleDateString(locale)
                      : "—",
                  ],
                ] as const
              ).map(([key, value]) => (
                <div key={key}>
                  <span>{t(locale, key)}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
            <h3>{t(locale, "history")}</h3>
            <div className="timeline">
              {shipment.history.map((event, i) => (
                <div key={i}>
                  <h3>{t(locale, event.status)}</h3>
                  <small>
                    {new Date(event.created_at).toLocaleString(locale)} · {event.location}
                  </small>
                  {event.description && <p>{event.description}</p>}
                </div>
              ))}
            </div>
            <div className="upcoming-steps">
              {shipmentStatuses
                .filter(
                  (s) =>
                    s !== "delayed" &&
                    shipmentStatuses.indexOf(s) >
                      shipmentStatuses.indexOf(
                        shipment.status as (typeof shipmentStatuses)[number],
                      ),
                )
                .map((s) => (
                  <div key={s}>
                    <span />
                    {t(locale, s)}
                  </div>
                ))}
            </div>
          </article>
        )}
      </section>
    </>
  );
}
