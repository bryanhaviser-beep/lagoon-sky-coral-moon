import { createFileRoute } from "@tanstack/react-router";
import { getPostHogClient } from "@/lib/posthog-server";

// Sends one line to PostHog Logs. Serverless, so flush before returning, but
// never wait more than a second or fail the proxied request over it.
async function logRelay(
  level: "info" | "warn" | "error",
  message: string,
  attributes: Record<string, string | number>,
) {
  const posthog = getPostHogClient();
  if (!posthog) return;
  posthog.logger[level](message, attributes);
  await Promise.race([
    posthog.flush().catch(() => {}),
    new Promise((resolve) => setTimeout(resolve, 1000)),
  ]);
}

// Reverse proxy to PostHog, so ad blockers don't drop events. The upstream
// region follows VITE_PUBLIC_POSTHOG_HOST.
async function proxyToPostHog({ request }: { request: Request }) {
  const host = import.meta.env.VITE_PUBLIC_POSTHOG_HOST?.trim();
  if (!host) return new Response(null, { status: 404 });

  const url = new URL(request.url);
  const pathname = url.pathname.replace(/^\/sv-relay/, "");
  const apiHostname = new URL(host).hostname;
  const hostname =
    pathname.startsWith("/static/") || pathname.startsWith("/array/")
      ? apiHostname.replace(".i.posthog.com", "-assets.i.posthog.com")
      : apiHostname;

  url.protocol = "https:";
  url.hostname = hostname;
  url.port = "443";
  url.pathname = pathname;

  const headers = new Headers(request.headers);
  headers.set("host", hostname);
  // Never forward the app's cookies or non-PostHog credentials.
  headers.delete("cookie");
  if (!/^Bearer ph[csx]_/.test(headers.get("authorization") ?? "")) {
    headers.delete("authorization");
  }
  headers.set("accept-encoding", "");

  let response: Response;
  try {
    response = await fetch(url, {
      method: request.method,
      headers,
      body: request.body,
      // @ts-expect-error - duplex is required for streaming request bodies
      duplex: "half",
    });
  } catch (error) {
    await logRelay("error", "posthog relay upstream unreachable", { method: request.method });
    throw error;
  }

  // Log attributes never include the path: it can contain the project token.
  if (response.status >= 400) {
    await logRelay("warn", "posthog relay upstream returned an error", {
      method: request.method,
      status: response.status,
    });
  } else if (pathname.startsWith("/array/")) {
    // Requested about once per page load, when the browser SDK starts.
    await logRelay("info", "posthog relay served sdk config", { status: response.status });
  }
  return response;
}

export const Route = createFileRoute("/sv-relay/$")({
  server: {
    handlers: {
      GET: proxyToPostHog,
      POST: proxyToPostHog,
    },
  },
});
