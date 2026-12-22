import type { Locale } from "@/i18n/config";

/**
 * Address lookups through Google Maps Platform (decision log D-072). Called
 * only from our own Route Handlers, so the API key stays on the server and the
 * visitor's browser never contacts Google directly. Nothing is stored or
 * logged here: never log the input, the coordinates or the request URL.
 */

const PLACES_AUTOCOMPLETE_URL = "https://places.googleapis.com/v1/places:autocomplete";
const GEOCODE_URL = "https://maps.googleapis.com/maps/api/geocode/json";
const TIMEOUT_MS = 4000;

export const addressLimits = { minInput: 3, maxInput: 120, maxSuggestions: 5 } as const;

/** Result types that describe a place a van can drive to, most specific first. */
const usefulResultTypes = ["street_address", "premise", "subpremise", "route", "establishment", "point_of_interest"];

/** The lookups are optional: without a key the form keeps its plain text inputs. */
export function addressLookupEnabled(): boolean {
  return Boolean(process.env.GOOGLE_MAPS_API_KEY);
}

function apiKey(): string {
  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) throw new Error("GOOGLE_MAPS_API_KEY is not set");
  return key;
}

type AutocompleteResponse = {
  suggestions?: Array<{ placePrediction?: { text?: { text?: string } } }>;
};

/** Places API (New) Autocomplete: full address texts for what the visitor has typed so far. */
export async function suggestAddresses(input: string, language: Locale): Promise<string[]> {
  const response = await fetch(PLACES_AUTOCOMPLETE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey(),
      "X-Goog-FieldMask": "suggestions.placePrediction.text.text",
    },
    // regionCode biases results towards the Netherlands without excluding other countries.
    body: JSON.stringify({ input, languageCode: language, regionCode: "nl" }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Places autocomplete failed with status ${response.status}`);

  const data = (await response.json()) as AutocompleteResponse;
  return (data.suggestions ?? [])
    .map((suggestion) => suggestion.placePrediction?.text?.text)
    .filter((text): text is string => typeof text === "string" && text.length > 0)
    .slice(0, addressLimits.maxSuggestions);
}

type GeocodeResponse = {
  status?: string;
  results?: Array<{ formatted_address?: string; types?: string[] }>;
};

/** Geocoding API: the address at a coordinate, or `null` when Google knows none there. */
export async function reverseGeocode(latitude: number, longitude: number, language: Locale): Promise<string | null> {
  const url = new URL(GEOCODE_URL);
  url.searchParams.set("latlng", `${latitude},${longitude}`);
  url.searchParams.set("language", language);
  url.searchParams.set("key", apiKey());

  const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS), cache: "no-store" });
  if (!response.ok) throw new Error(`Geocoding failed with status ${response.status}`);

  const data = (await response.json()) as GeocodeResponse;
  if (data.status === "ZERO_RESULTS") return null;
  if (data.status !== "OK") throw new Error(`Geocoding failed with status ${data.status ?? "unknown"}`);

  const match = (data.results ?? []).find((result) => result.types?.some((type) => usefulResultTypes.includes(type)));
  return match?.formatted_address ?? null;
}
