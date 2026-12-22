import { defaultLocale, hasLocale } from "@/i18n/config";
import { allowUpstreamCall, guardAddressRequest, json, readBody } from "@/lib/address-api";
import { addressLimits, suggestAddresses } from "@/lib/address-lookup";

/** Address suggestions for the quote form. Body: `{ input, language }`. */
export async function POST(request: Request) {
  const blocked = guardAddressRequest(request, "suggest");
  if (blocked) return blocked;

  const body = await readBody(request);
  const input = typeof body.input === "string" ? body.input.trim() : "";
  const language = typeof body.language === "string" && hasLocale(body.language) ? body.language : defaultLocale;
  if (input.length < addressLimits.minInput || input.length > addressLimits.maxInput) {
    return json({ error: "invalid" }, 400);
  }
  if (!allowUpstreamCall("suggest")) return json({ error: "rate_limited" }, 429);

  try {
    return json({ suggestions: await suggestAddresses(input, language) });
  } catch (error) {
    // Status only: the message never contains the visitor's input.
    console.error("address suggest:", error instanceof Error ? error.message : "unknown error");
    return json({ error: "upstream" }, 502);
  }
}
