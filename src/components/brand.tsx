import { Link } from "@tanstack/react-router";
import type { Locale } from "@/lib/i18n";

export function Brand({ locale = "fr" }: { locale?: Locale }) {
  const content = (
    <>
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path d="M5 8h23l7 8-7 8H15l-4 8H2l9-17h14l3-3H8z" fill="currentColor" />
      </svg>
      <span>
        <strong>
          REDCORE<span>EXPRESS</span>
        </strong>
        <small>MOVING WITHOUT LIMITS.</small>
      </span>
    </>
  );
  return locale === "fr" ? (
    <Link to="/" activeOptions={{ exact: true }} className="brand" aria-label="REDCORE EXPRESS">
      {content}
    </Link>
  ) : (
    <Link
      to="/$locale"
      params={{ locale }}
      activeOptions={{ exact: true }}
      className="brand"
      aria-label="REDCORE EXPRESS"
    >
      {content}
    </Link>
  );
}
