import { defaultLocale, hasLocale } from "@/i18n/config";
import { allowUpstreamCall, guardAddressRequest, json, readBody } from "@/lib/address-api";
import { reverseGeocode } from "@/lib/address-lookup";

function coordinate(value: unknown, max: number): number | null {
  return typeof value === "number" && Number.isFinite(value) && Math.abs(value) <= max ? value : null;
}

/** Address at the visitor's position ("Use my location"). Body: `{ latitude, longitude, language }`. */
export async function POST(request: Request) {
  const blocked = guardAddressRequest(request, "reverse");
  if (blocked) return blocked;

  const body = await readBody(request);
  const latitude = coordinate(body.latitude, 90);
  const longitude = coordinate(body.longitude, 180);
  const language = typeof body.language === "string" && hasLocale(body.language) ? body.language : defaultLocale;
  if (latitude === null || longitude === null) return json({ error: "invalid" }, 400);
  if (!allowUpstreamCall("reverse")) return json({ error: "rate_limited" }, 429);

  try {
    return json({ address: await reverseGeocode(latitude, longitude, language) });
  } catch (error) {
    // Status only: the message never contains the coordinates or the request URL.
    console.error("address reverse:", error instanceof Error ? error.message : "unknown error");
    return json({ error: "upstream" }, 502);
  }
}
