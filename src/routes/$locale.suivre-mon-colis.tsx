import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { z } from "zod";
import { ArrowRight, CalendarDays, Clock3, MapPin, Package, Truck } from "lucide-react";
import { PageBanner, PageProblem } from "@/components/public-pages";
import { NotFoundPage } from "@/components/not-found-page";
import { localeOf, t, type Key, type Locale } from "@/lib/i18n";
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
  const { code = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <TrackingResults
      locale={localeOf(raw)}
      code={code}
      onSearch={(nextCode) => navigate({ search: { code: nextCode } })}
    />
  );
}

export function TrackingResults({
  locale,
  code,
  onSearch,
}: {
  locale: Locale;
  code: string;
  onSearch: (code: string) => void;
}) {
  const [input, setInput] = useState(code);
  const { data, isFetching } = useSuspenseQuery(trackingOptions(code));
  const shipment = data.shipment as unknown as Tracking | null;
  return (
    <>
      <PageBanner locale={locale} title="trackingTitle" description="trackingDesc" />
      <section className="section container tracking-page">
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
            onSearch(input.trim());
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
          <article className="tracking-result" aria-live="polite">
            <header className="tracking-result-header">
              <div className="tracking-result-identity">
                <span className="tracking-result-icon" aria-hidden="true">
                  <Package size={22} />
                </span>
                <div>
                  <span className="tracking-result-label">{t(locale, "code")}</span>
                  <h2>{shipment.tracking_code}</h2>
                </div>
              </div>
              <span className={`tracking-result-status tracking-status-${shipment.status}`}>
                <span aria-hidden="true" />
                {t(locale, shipment.status)}
              </span>
            </header>
            <div className="tracking-route">
              <div className="tracking-route-stop">
                <span>{t(locale, "origin")}</span>
                <strong>{shipment.origin_city}</strong>
                <small>{shipment.origin_country}</small>
              </div>
              <div className="tracking-route-connector" aria-hidden="true">
                <span />
                <Truck size={20} />
              </div>
              <div className="tracking-route-stop tracking-route-destination">
                <span>{t(locale, "destination")}</span>
                <strong>{shipment.destination_city}</strong>
                <small>{shipment.destination_country}</small>
              </div>
            </div>
            <div className="tracking-facts">
              {(
                [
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
              ).map(([key, value], index) => (
                <div className="tracking-fact" key={key}>
                  <span className="tracking-fact-icon" aria-hidden="true">
                    {index === 0 ? (
                      <MapPin size={17} />
                    ) : index === 3 ? (
                      <CalendarDays size={17} />
                    ) : (
                      <Package size={17} />
                    )}
                  </span>
                  <div>
                    <span>{t(locale, key)}</span>
                    <strong>{value}</strong>
                  </div>
                </div>
              ))}
            </div>
            <section className="tracking-history">
              <div className="tracking-history-heading">
                <div>
                  <span className="tracking-result-label">REDCORE EXPRESS</span>
                  <h3>{t(locale, "history")}</h3>
                </div>
                <span className="tracking-history-count">{shipment.history.length}</span>
              </div>
              {shipment.history.length > 0 && (
                <ol className="tracking-timeline" aria-label={t(locale, "history")}>
                  {shipment.history.map((event, i) => (
                    <li
                      className={
                        i === shipment.history.length - 1
                          ? "tracking-timeline-event is-current"
                          : "tracking-timeline-event"
                      }
                      key={`${event.created_at}-${i}`}
                    >
                      <span className="tracking-timeline-marker" aria-hidden="true" />
                      <div className="tracking-timeline-card">
                        <div className="tracking-timeline-heading">
                          <h4>{t(locale, event.status)}</h4>
                          <time dateTime={event.created_at}>
                            <Clock3 size={14} />
                            {new Date(event.created_at).toLocaleString(locale, {
                              dateStyle: "medium",
                              timeStyle: "short",
                            })}
                          </time>
                        </div>
                        {event.location && (
                          <p className="tracking-timeline-location">
                            <MapPin size={14} />
                            {event.location}
                          </p>
                        )}
                        {event.description && <p>{event.description}</p>}
                      </div>
                    </li>
                  ))}
                </ol>
              )}
              <div className="tracking-upcoming-steps">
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
                    <div className="tracking-upcoming-step" key={s}>
                      <span aria-hidden="true" />
                      {t(locale, s)}
                    </div>
                  ))}
              </div>
            </section>
          </article>
        )}
      </section>
    </>
  );
}
