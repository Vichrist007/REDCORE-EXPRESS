import { Link } from "@tanstack/react-router";
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="REDCORE EXPRESS">
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path d="M5 8h23l7 8-7 8H15l-4 8H2l9-17h14l3-3H8z" fill="currentColor" />
      </svg>
      <span>
        <strong>
          REDCORE<span>EXPRESS</span>
        </strong>
        <small>MOVING WITHOUT LIMITS.</small>
      </span>
    </Link>
  );
}
