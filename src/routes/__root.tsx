import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  useLocation,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

import { supabase } from "@/integrations/supabase/client";
import { CookieConsent } from "@/components/cookie-consent";
import { NotFoundPage } from "@/components/not-found-page";
import appCss from "../styles.css?url";
import { localeOf, t } from "@/lib/i18n";
import "@/lib/translations";

const usePreloaderLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function NotFoundComponent() {
  return <NotFoundPage fullScreen />;
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  const locale = localeOf(useLocation().pathname.split("/")[1] ?? "fr");

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          {t(locale, "loadErrorTitle")}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">{t(locale, "loadErrorDescription")}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t(locale, "retry")}
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            {t(locale, "goHome")}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "REDCORE EXPRESS — Moving Without Limits." },
      {
        name: "description",
        content:
          "Transport international de marchandises par voie terrestre, maritime et aérienne.",
      },
      { name: "author", content: "REDCORE EXPRESS" },
      { property: "og:title", content: "REDCORE EXPRESS — Moving Without Limits." },
      {
        property: "og:description",
        content:
          "Transport international de marchandises par voie terrestre, maritime et aérienne.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;450;500;550;600;650;700&family=Montserrat:wght@400;500;600;650;700;750;800;900&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (!["SIGNED_IN", "SIGNED_OUT", "USER_UPDATED"].includes(event)) return;
      router.invalidate();
      if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
    });
    return () => data.subscription.unsubscribe();
  }, [router, queryClient]);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <CookieConsent />
      <RoutePreloader />
    </QueryClientProvider>
  );
}

function RoutePreloader() {
  const isLoading = useRouterState({ select: (state) => state.isLoading });
  const pathname = useLocation().pathname;
  const locale = localeOf(pathname.split("/")[1] || "fr");
  const [visible, setVisible] = useState(true);
  const visibleSince = useRef(Date.now());

  usePreloaderLayoutEffect(() => {
    visibleSince.current = Date.now();
    setVisible(true);
  }, [pathname]);

  useEffect(() => {
    if (isLoading) {
      visibleSince.current = Date.now();
      setVisible(true);
      return;
    }

    const remaining = Math.max(0, 1200 - (Date.now() - visibleSince.current));
    const timeout = window.setTimeout(() => setVisible(false), remaining);
    return () => window.clearTimeout(timeout);
  }, [isLoading, pathname]);

  if (!visible) return null;

  return (
    <div className="page-preloader" role="status" aria-live="polite">
      <div className="page-preloader-card">
        <div className="page-preloader-brand">
          <span className="page-preloader-logo" aria-hidden="true">
            <svg viewBox="0 0 40 40">
              <path d="M5 8h23l7 8-7 8H15l-4 8H2l9-17h14l3-3H8z" fill="currentColor" />
            </svg>
          </span>
          <span className="page-preloader-name">
            <strong>REDCORE</strong>
            <span>EXPRESS</span>
          </span>
        </div>
        <span className="page-preloader-spinner" aria-hidden="true" />
        <span className="page-preloader-message">{t(locale, "loading")}</span>
      </div>
    </div>
  );
}
