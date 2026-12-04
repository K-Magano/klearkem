import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Mail } from "lucide-react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import klearkemLogo from "../assets/klearkem-logo.png.asset.json";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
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
      { title: "KlearKem | Industrial Cleaning Solutions" },
      {
        name: "description",
        content:
          "South African cleaning chemicals and industrial housekeeping solutions for commercial, industrial, and mining environments.",
      },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "KlearKem | Industrial Cleaning Solutions" },
      {
        property: "og:description",
        content:
          "South African cleaning chemicals and industrial housekeeping solutions for commercial, industrial, and mining environments.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@Lovable" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap",
      },
      { rel: "icon", href: "/klearkem-favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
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

  return (
    <QueryClientProvider client={queryClient}>
      <div className="site-shell">
        <a className="sr-only focus:not-sr-only" href="#main-content">
          Skip to content
        </a>
        <header className="site-header">
          <Link to="/" className="brand-lockup" aria-label="KlearKem home">
           <img className="brand-logo" src="/klearkem-logo.png" alt="KlearKem" />
          </Link>
          <nav className="site-nav" aria-label="Main navigation">
            <Link to="/solutions">Solutions</Link>
            <Link to="/industries">Industries</Link>
            <Link to="/about">Our story</Link>
            {/* <a
              href="mailto:info@klearkem.co.za?subject=Quote%20enquiry%20for%20KlearKem"
              className="nav-cta"
            >
              Request a quote <Mail size={16} aria-hidden="true" />
            </a> */}
          </nav>
        </header>
        <Outlet />
        <footer className="site-footer">
          <div className="page-container">
            <div className="footer-main">
              <div className="footer-brand">
                <Link to="/" className="brand-lockup" aria-label="KlearKem home">
                 <img className="brand-logo" src="/klearkem-logo.png" alt="KlearKem" />
                </Link>
                <p>
                  Cleaning chemicals and industrial housekeeping support for safer,
                  high-performing workplaces across South Africa.
                </p>
              </div>
              <nav className="footer-nav" aria-label="Footer navigation">
                <Link to="/solutions">Solutions</Link>
                <Link to="/industries">Industries</Link>
                <Link to="/about">Our story</Link>
              </nav>
              <div className="footer-contact">
                <span className="footer-contact-label">Contact</span>
                <a href="mailto:info@klearkem.co.za">info@klearkem.co.za</a>
              </div>
            </div>
            <div className="footer-bottom">
              <span>© {new Date().getFullYear()} KlearKem</span>
              <span>Clean means safe. Clear means compliant.</span>
            </div>
          </div>
        </footer>
      </div>
    </QueryClientProvider>
  );
}
