import { defaultLocale, hasLocale } from "@/i18n/config";
import { allowUpstreamCall, guardAddressRequest, json, readBody } from "@/lib/address-api";
import { addressLimits, drivingDistance } from "@/lib/address-lookup";

function address(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim().replace(/\s+/g, " ");
  return text.length >= addressLimits.minAddress && text.length <= addressLimits.maxAddress ? text : null;
}

/** Driving distance between the two addresses of a quote. Body: `{ origin, destination, language }`. */
export async function POST(request: Request) {
  const blocked = guardAddressRequest(request, "distance");
  if (blocked) return blocked;

  const body = await readBody(request);
  const origin = address(body.origin);
  const destination = address(body.destination);
  const language = typeof body.language === "string" && hasLocale(body.language) ? body.language : defaultLocale;
  if (!origin || !destination) return json({ error: "invalid" }, 400);
  if (!allowUpstreamCall("distance")) return json({ error: "rate_limited" }, 429);

  try {
    return json({ meters: await drivingDistance(origin, destination, language) });
  } catch (error) {
    // Status only: the message never contains the addresses.
    console.error("address distance:", error instanceof Error ? error.message : "unknown error");
    return json({ error: "upstream" }, 502);
  }
}
