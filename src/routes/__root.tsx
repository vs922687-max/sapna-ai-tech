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
import { Suspense, lazy, useEffect, useState, type ReactNode } from "react";
import { CookieConsent } from "@/components/cookie-consent";
import { AdSenseLoader } from "@/components/adsense-loader";
import { AdsterraSocialBar } from "@/components/adsterra-ads";
import { CONSENT_DEFAULTS_SCRIPT } from "@/lib/consent-defaults";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4">
      <div className="glass-strong max-w-md rounded-2xl p-10 text-center shadow-elegant">
        <h1 className="text-7xl font-bold text-gradient-primary">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
          >
            Go home
          </Link>
          <Link
            to="/gov"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-accent"
          >
            Government Services
          </Link>
          <Link
            to="/tools"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-accent"
          >
            AI Tools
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
    <div className="flex min-h-dvh items-center justify-center bg-background px-4">
      <div className="glass-strong max-w-md rounded-2xl p-10 text-center shadow-elegant">
        <h1 className="text-7xl font-bold text-gradient-primary">500</h1>
        <h2 className="mt-4 text-xl font-semibold tracking-tight">
          This page didn't load
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. Try again, or explore another section.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
          <a
            href="/gov"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Government Services
          </a>
          <a
            href="/tools"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            AI Tools
          </a>
        </div>
      </div>
    </div>
  );
}

const TITLE = "Bharat AI Sathi — Free AI Tools & Government Services for India";
const DESCRIPTION =
  "Bharat AI Sathi offers free AI tools, content creation, office tools, government services guides, forms and more — in Hindi, English and Indian languages.";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "author", content: "Bharat AI Sathi" },
      { name: "theme-color", content: "#0f1226" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-title", content: "Bharat AI Sathi" },
      { name: "apple-mobile-web-app-status-bar-style", content: "default" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Bharat AI Sathi" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:image", content: "https://www.bharataisathi.com/og-default.jpg" },
      { name: "twitter:image", content: "https://www.bharataisathi.com/og-default.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "google-site-verification", content: "zmj1xBBhvb2DhYZ0yKV58cHWTOOJcUeDnUH2C2X2ST4" },
      { name: "google-site-verification", content: "z4tOEKbQPw4Q-RDwxqWiN4PJ9kNZjnELHBZ5x1zZVD4" },
      { name: "google-adsense-account", content: "ca-pub-4119150710486933" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "preconnect", href: "https://ruyguyknhfiusojpayqb.supabase.co", crossOrigin: "anonymous" },
      { rel: "dns-prefetch", href: "https://ruyguyknhfiusojpayqb.supabase.co" },
      { rel: "dns-prefetch", href: "https://pagead2.googlesyndication.com" },
      { rel: "dns-prefetch", href: "https://googleads.g.doubleclick.net" },
    ],

    scripts: [
      { children: CONSENT_DEFAULTS_SCRIPT },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Bharat AI Sathi",
          url: "https://www.bharataisathi.com",
          logo: "https://www.bharataisathi.com/app-icon-512.png",
          email: "support@bharataisathi.com",
          areaServed: "IN",
          sameAs: [],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Bharat AI Sathi",
          url: "https://www.bharataisathi.com",
          inLanguage: ["en-IN", "hi-IN"],
          potentialAction: {
            "@type": "SearchAction",
            target: "https://www.bharataisathi.com/gov/search?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        }),
      },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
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

// Lazy-loaded after the page is idle so the floating agent never slows
// the homepage or first paint.
const SathiAgentWidget = lazy(() => import("@/components/sathi-agent-widget"));

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const [showAgent, setShowAgent] = useState(false);
  useEffect(() => {
    const idle = window.requestIdleCallback?.bind(window);
    if (idle) {
      const id = idle(() => setShowAgent(true), { timeout: 2500 });
      return () => window.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(() => setShowAgent(true), 1500);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      <Toaster position="top-right" richColors />
      <CookieConsent />
      <AdSenseLoader />
      <AdsterraSocialBar />
      {showAgent && (
        <Suspense fallback={null}>
          <SathiAgentWidget />
        </Suspense>
      )}
    </QueryClientProvider>
  );
}
