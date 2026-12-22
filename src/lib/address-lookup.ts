import type { Locale } from "@/i18n/config";

/**
 * Address lookups through Google Maps Platform (decision log D-072). Called
 * only from our own Route Handlers, so the API key stays on the server and the
 * visitor's browser never contacts Google directly. Nothing is stored or
 * logged here: never log the input, the coordinates or the request URL.
 *
 * When Google refuses the key (API not enabled, key restriction, billing,
 * quota) its explanation is added to the thrown error, so the server log says
 * what to fix. Those messages describe the key and the project, not the request.
 */

const PLACES_AUTOCOMPLETE_URL = "https://places.googleapis.com/v1/places:autocomplete";
const GEOCODE_URL = "https://maps.googleapis.com/maps/api/geocode/json";
const ROUTES_URL = "https://routes.googleapis.com/directions/v2:computeRoutes";
const TIMEOUT_MS = 4000;
/** Routes has to look up both address texts before it can route, so it gets longer. */
const ROUTE_TIMEOUT_MS = 6000;

export const addressLimits = { minInput: 3, maxInput: 120, maxSuggestions: 5, minAddress: 5, maxAddress: 200 } as const;

/**
 * Result types that describe a place a van can drive to, best first. Google
 * often lists a business or landmark before the street address, and such a
 * result can carry a PO box or a plus code as its address, so a real street
 * address wins wherever it is in the list and a street name comes next.
 * Businesses and landmarks are not used: an empty answer lets the customer
 * type the address, a wrong one sends the van to the wrong door.
 */
const usefulResultTypes = ["street_address", "premise", "subpremise", "route"];

type GeocodeResult = { formatted_address?: string; types?: string[] };

/**
 * Google also files PO boxes under the address types ("Postbus 1347, 9701 BH
 * Groningen" came back for a point in a city centre). Nothing can be collected
 * from or delivered to a PO box, so those results are skipped.
 */
const poBoxPattern = /^\s*(postbus|p\.?\s?o\.?\s?box|postfach)\b/i;

function isDrivable(result: GeocodeResult): result is GeocodeResult & { formatted_address: string } {
  if (!result.formatted_address || result.types?.includes("post_box")) return false;
  return !poBoxPattern.test(result.formatted_address);
}

/** The best drivable address among Google's reverse-geocoding results, or `null`. */
export function pickAddress(results: GeocodeResult[]): string | null {
  for (const type of usefulResultTypes) {
    const match = results.filter(isDrivable).find((result) => result.types?.includes(type));
    if (match) return match.formatted_address;
  }
  return null;
}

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
  if (!response.ok) {
    const refusal = response.status === 403 || response.status === 429 ? await placesErrorMessage(response) : "";
    throw new Error(`Places autocomplete failed with status ${response.status}${refusal}`);
  }

  const data = (await response.json()) as AutocompleteResponse;
  return (data.suggestions ?? [])
    .map((suggestion) => suggestion.placePrediction?.text?.text)
    .filter((text): text is string => typeof text === "string" && text.length > 0)
    .slice(0, addressLimits.maxSuggestions);
}

/** Google's reason for refusing the key (Places and Routes share the format), as ": reason", or "". */
async function placesErrorMessage(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { error?: { status?: string; message?: string } };
    const reason = [body.error?.status, body.error?.message].filter(Boolean).join(" ");
    return reason ? `: ${reason.slice(0, 300)}` : "";
  } catch {
    return "";
  }
}

/** Statuses that are about the key or the quota, never about the request. */
const keyProblemStatuses = ["REQUEST_DENIED", "OVER_QUERY_LIMIT", "OVER_DAILY_LIMIT"];

type GeocodeResponse = {
  status?: string;
  error_message?: string;
  results?: GeocodeResult[];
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
  if (data.status !== "OK") {
    const refusal = data.status && keyProblemStatuses.includes(data.status) && data.error_message ? `: ${data.error_message.slice(0, 300)}` : "";
    throw new Error(`Geocoding failed with status ${data.status ?? "unknown"}${refusal}`);
  }

  return pickAddress(data.results ?? []);
}

type GeocodedWaypoint = { partialMatch?: boolean; type?: string[] };

/** Google matched the text to a town, district or postcode area itself, so the text is that place's name. */
const areaTypes = [
  "locality",
  "postal_town",
  "postal_code",
  "sublocality",
  "sublocality_level_1",
  "neighborhood",
  "administrative_area_level_2",
  "administrative_area_level_3",
];

/**
 * Four digits and two letters. "nr", "no" and "hs" are skipped because they
 * also follow a number that is part of a street name ("Plein 1945 nr 7"); a
 * real postcode with those letters still passes when the town is written too.
 */
const dutchPostcode = /\b[1-9]\d{3}\s?(?!nr\b|no\b|hs\b)[a-z]{2}\b/i;

/** Words that can follow a street and number without being a town: countries and house-number additions. */
const notATown = new Set([
  ...["nederland", "netherlands", "the", "holland", "belgie", "belgië", "belgium", "belgique", "duitsland", "deutschland", "germany", "frankrijk", "france"],
  ...["bis", "huis", "boven", "beneden", "achter", "voor", "rood", "zwart", "unit", "bus", "apt", "flat", "hoog", "etage", "verdieping", "floor"],
]);

const hasTownWord = (text: string) => (text.toLowerCase().match(/\p{L}{3,}/gu) ?? []).some((word) => !notATown.has(word));

/**
 * Whether an address text says where its street is: a Dutch postcode, a town
 * after a comma ("Damrak 1, Amsterdam") or a town after the house number
 * ("Damrak 1 Amsterdam"). "Dorpsstraat 12" does not: dozens of towns have one,
 * Google picks any of them and calls it an exact match. When in doubt the
 * answer is no, because a missing distance is better than a wrong one.
 */
export function namesTown(address: string): boolean {
  const text = address.trim();
  if (dutchPostcode.test(text)) return true;

  const [first = "", ...rest] = text.split(",");
  if (rest.length > 0) return rest.some(hasTownWord);

  const tokens = first.trim().split(/\s+/);
  const numberAt = tokens.findIndex((token) => /\d/.test(token));
  // No house number, or the number comes first: street and town cannot be told apart.
  if (numberAt < 1) return false;
  return hasTownWord(tokens.slice(numberAt + 1).join(" "));
}

/** A waypoint can be routed to when Google matched it fully and it is clear which town is meant. */
export function isLocated(address: string, waypoint: GeocodedWaypoint | undefined): boolean {
  if (waypoint?.partialMatch) return false;
  return Boolean(waypoint?.type?.some((type) => areaTypes.includes(type))) || namesTown(address);
}
type ComputeRoutesResponse = {
  routes?: Array<{ distanceMeters?: number }>;
  geocodingResults?: { origin?: GeocodedWaypoint; destination?: GeocodedWaypoint };
};

/**
 * Routes API: driving distance in metres between two address texts, or `null`
 * when Google finds no route (unknown address, no road connection), could only
 * match part of an address, or an address does not say which town it is in
 * (`isLocated`). Traffic is ignored: the distance is for a quote, not for
 * navigation. Never invent a value here; without an answer the quote request
 * simply has no distance.
 *
 * The checks exist because an incomplete address still gets a route:
 * "Dorpsstraat 12" without a town came back as 655 km from Rotterdam, as an
 * exact match. A wrong distance in the request is worse than none (owner,
 * 2026-12-22: no town name, no calculation).
 */
export async function drivingDistance(origin: string, destination: string, language: Locale): Promise<number | null> {
  const response = await fetch(ROUTES_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey(),
      "X-Goog-FieldMask":
        "routes.distanceMeters,geocodingResults.origin.partialMatch,geocodingResults.origin.type,geocodingResults.destination.partialMatch,geocodingResults.destination.type",
    },
    body: JSON.stringify({
      origin: { address: origin },
      destination: { address: destination },
      travelMode: "DRIVE",
      routingPreference: "TRAFFIC_UNAWARE",
      languageCode: language,
      // Reads ambiguous address texts as Dutch ones first.
      regionCode: "nl",
    }),
    signal: AbortSignal.timeout(ROUTE_TIMEOUT_MS),
    cache: "no-store",
  });
  if (!response.ok) {
    const refusal = response.status === 403 || response.status === 429 ? await placesErrorMessage(response) : "";
    throw new Error(`Routes failed with status ${response.status}${refusal}`);
  }

  const data = (await response.json()) as ComputeRoutesResponse;
  if (!isLocated(origin, data.geocodingResults?.origin) || !isLocated(destination, data.geocodingResults?.destination)) return null;
  const meters = data.routes?.[0]?.distanceMeters;
  return typeof meters === "number" && Number.isFinite(meters) && meters > 0 ? Math.round(meters) : null;
}
