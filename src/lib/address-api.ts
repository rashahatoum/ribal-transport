import { addressLookupEnabled } from "@/lib/address-lookup";
import { createRateLimiter } from "@/lib/rate-limit";

/**
 * Shared checks for the address Route Handlers. They forward to a paid Google
 * API, so they only answer our own pages and cap how often they can be called.
 */

type AddressEndpoint = "suggest" | "reverse" | "distance";

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

/** Per visitor (IP) per minute for every request, and per day for the calls that reach Google. */
const limiters: Record<AddressEndpoint, { perClient: ReturnType<typeof createRateLimiter>; total: ReturnType<typeof createRateLimiter> }> = {
  suggest: { perClient: createRateLimiter({ limit: 60, windowMs: MINUTE }), total: createRateLimiter({ limit: 1000, windowMs: DAY }) },
  reverse: { perClient: createRateLimiter({ limit: 10, windowMs: MINUTE }), total: createRateLimiter({ limit: 300, windowMs: DAY }) },
  distance: { perClient: createRateLimiter({ limit: 10, windowMs: MINUTE }), total: createRateLimiter({ limit: 500, windowMs: DAY }) },
};

const MAX_BODY_CHARS = 1000;

export function json(body: unknown, status = 200): Response {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

/** Browsers mark same-origin fetches; tools that send neither header are refused. */
function isSameOrigin(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site) return site === "same-origin";

  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function clientKey(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

/** Returns an error response when the request must not be served, otherwise `null`. */
export function guardAddressRequest(request: Request, endpoint: AddressEndpoint): Response | null {
  if (!addressLookupEnabled()) return json({ error: "unavailable" }, 503);
  if (!isSameOrigin(request)) return json({ error: "forbidden" }, 403);
  if (!limiters[endpoint].perClient(clientKey(request))) return json({ error: "rate_limited" }, 429);
  return null;
}

/**
 * Counts one call to Google against the site-wide daily cap. Call it only for
 * valid requests, so junk traffic cannot use up the day's allowance.
 */
export function allowUpstreamCall(endpoint: AddressEndpoint): boolean {
  return limiters[endpoint].total("all");
}

/** Parses a small JSON object body; anything else becomes an empty object. */
export async function readBody(request: Request): Promise<Record<string, unknown>> {
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_CHARS) return {};
    const body: unknown = JSON.parse(text);
    return body && typeof body === "object" && !Array.isArray(body) ? (body as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}
