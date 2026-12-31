import { useEffect } from "react";
import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { PostHogProvider, usePostHog } from "@posthog/react";
import { AuthProvider } from "@/lib/auth/provider";
import { authClient, authEnabled } from "@/lib/auth/client";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";

const APP_NAME = "THE SOVEREIGN";

const posthogToken = import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
const posthogHost = import.meta.env.VITE_PUBLIC_POSTHOG_HOST?.trim();

if (typeof window !== "undefined" && import.meta.env.DEV) {
  for (const [name, value] of [
    ["VITE_PUBLIC_POSTHOG_PROJECT_TOKEN", posthogToken],
    ["VITE_PUBLIC_POSTHOG_HOST", posthogHost],
  ]) {
    if (!value) {
      console.error(
        `${name} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${name} is configured`,
      );
    }
  }
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      { name: "theme-color", content: "#0c0b0a" },
      {
        name: "description",
        content: "THE SOVEREIGN — luxury chess vault with cassette lift and HG-JH210 hinge studio.",
      },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Outfit:wght@400;500;600&display=swap",
      },
    ],
  }),
  component: RootDocument,
});

// Keeps PostHog's identity in step with the Better Auth session. It follows the
// session rather than the sign-in buttons, so it also covers full-page OAuth
// redirects, sessions created automatically by the gate, reloads and expiry.
function PostHogIdentify() {
  const posthog = usePostHog();
  const { data, isPending, error } = authClient.useSession();
  const userId = data?.user.id;
  const email = data?.user.email;
  const name = data?.user.name;

  useEffect(() => {
    // A failed session lookup says nothing about whether the user signed out.
    if (isPending || error) return;
    const identified = posthog.get_property("$user_state") === "identified";
    if (!userId) {
      // Never reset an anonymous visitor, that would discard their history.
      if (identified) posthog.reset();
      return;
    }
    if (identified && posthog.get_distinct_id() !== userId) posthog.reset();
    posthog.identify(userId, { email, name });
  }, [posthog, isPending, error, userId, email, name]);

  return null;
}

function RootDocument() {
  const app = (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  );

  return (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="bg-bg text-fg">
        <PreviewHostBridge />
        {posthogToken && posthogHost ? (
          <PostHogProvider
            apiKey={posthogToken}
            options={{
              // Same-origin reverse proxy, see src/routes/sv-relay.$.ts
              api_host: "/sv-relay",
              ui_host: posthogHost.replace(".i.posthog.com", ".posthog.com"),
              defaults: "2026-08-30",
              capture_exceptions: true,
              tracing_headers: typeof window !== "undefined" ? [window.location.hostname] : [],
            }}
          >
            {/* With auth off every visitor is the shared dev user, so leave them anonymous. */}
            {authEnabled && <PostHogIdentify />}
            {app}
          </PostHogProvider>
        ) : (
          app
        )}
        <Scripts />
      </body>
    </html>
  );
}
