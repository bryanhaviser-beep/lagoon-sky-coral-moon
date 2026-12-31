import { PostHog } from "posthog-node";

let posthogClient: PostHog | null = null;
let hasWarnedMissingConfig = false;

/** Server-only PostHog client. Returns null when PostHog is not configured. */
export function getPostHogClient(): PostHog | null {
  const token = (
    process.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN ??
    import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN
  )?.trim();
  const host = (
    process.env.VITE_PUBLIC_POSTHOG_HOST ?? import.meta.env.VITE_PUBLIC_POSTHOG_HOST
  )?.trim();

  if (!token || !host) {
    if (process.env.NODE_ENV !== "production" && !hasWarnedMissingConfig) {
      hasWarnedMissingConfig = true;
      const name = token ? "VITE_PUBLIC_POSTHOG_HOST" : "VITE_PUBLIC_POSTHOG_PROJECT_TOKEN";
      console.warn(
        `${name} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${name} is configured`,
      );
    }
    return null;
  }

  posthogClient ??= new PostHog(token, {
    host,
    // Serverless (Vercel): send right away and await `flush()` in the handler.
    flushAt: 1,
    flushInterval: 0,
    requestTimeout: 2000,
    fetchRetryCount: 0,
    enableExceptionAutocapture: true,
    // PostHog Logs: only lines written through `posthog.logger` are exported.
    logs: { serviceName: "sovereign-server" },
  });
  return posthogClient;
}
