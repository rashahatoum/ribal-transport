/**
 * Quote request model: step definitions, validation and the WhatsApp handoff
 * message. Pure functions only (no React), so the rules are easy to test and to
 * reuse. Nothing here stores or sends personal data; the customer sends the
 * message from WhatsApp.
 */

export const quoteSteps = ["contact", "route", "shipment"] as const;
export type QuoteStep = (typeof quoteSteps)[number];

export const goodsTypes = ["furniture", "moving", "boxes", "appliances", "business", "other"] as const;
export type GoodsType = (typeof goodsTypes)[number];

export type QuoteRequest = {
  name: string;
  phone: string;
  /** Single-line address texts: typed, picked from a suggestion or filled from the location (D-072). */
  pickup: string;
  delivery: string;
  goodsType: GoodsType | "";
  description: string;
  length: string;
  width: string;
  height: string;
  dimensionsUnsure: boolean;
  weight: string;
  weightUnsure: boolean;
};

export const emptyQuoteRequest: QuoteRequest = {
  name: "",
  phone: "",
  pickup: "",
  delivery: "",
  goodsType: "",
  description: "",
  length: "",
  width: "",
  height: "",
  dimensionsUnsure: false,
  weight: "",
  weightUnsure: false,
};

/** Error codes map to `quoteForm.errors.*` messages. */
export type QuoteErrorCode = "name" | "phone" | "address" | "goodsType" | "dimensions" | "weight";
export type QuoteField = keyof QuoteRequest;
export type QuoteErrors = Partial<Record<QuoteField, QuoteErrorCode>>;

/** Upper bounds that catch typos (e.g. mm instead of cm) without limiting real loads. */
const limits = { dimensionCm: 2000, weightKg: 20000 } as const;

/** Parses a positive number; accepts a decimal comma ("1,5"). */
export function parseAmount(value: string): number | null {
  const normalized = value.trim().replace(",", ".");
  if (!/^\d+(\.\d+)?$/.test(normalized)) return null;
  const amount = Number(normalized);
  return amount > 0 ? amount : null;
}

function isValidPhone(value: string): boolean {
  const trimmed = value.trim();
  if (!/^\+?[\d\s().-]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15;
}

const isAddress = (value: string) => value.trim().length >= 5;

/** Validates one step. Returns an empty object when the step is complete. */
export function validateStep(step: QuoteStep, data: QuoteRequest): QuoteErrors {
  const errors: QuoteErrors = {};
  switch (step) {
    case "contact":
      if (data.name.trim().length < 2) errors.name = "name";
      if (!isValidPhone(data.phone)) errors.phone = "phone";
      break;
    case "route":
      if (!isAddress(data.pickup)) errors.pickup = "address";
      if (!isAddress(data.delivery)) errors.delivery = "address";
      break;
    case "shipment": {
      if (!data.goodsType) errors.goodsType = "goodsType";
      if (!data.dimensionsUnsure) {
        for (const field of ["length", "width", "height"] as const) {
          const amount = parseAmount(data[field]);
          if (amount === null || amount > limits.dimensionCm) errors[field] = "dimensions";
        }
      }
      if (!data.weightUnsure) {
        const amount = parseAmount(data.weight);
        if (amount === null || amount > limits.weightKg) errors.weight = "weight";
      }
      break;
    }
  }
  return errors;
}

/** First step with errors, used before the handoff as a final safety check. */
export function firstInvalidStep(data: QuoteRequest): QuoteStep | null {
  return quoteSteps.find((step) => Object.keys(validateStep(step, data)).length > 0) ?? null;
}

export type QuoteMessageLabels = {
  title: string;
  name: string;
  phone: string;
  pickup: string;
  delivery: string;
  distance: string;
  goodsType: string;
  description: string;
  dimensions: string;
  weight: string;
  notSure: string;
  photos: string;
};

/** Trims and collapses whitespace, as the message does for every single-line value. */
export const clean = (value: string) => value.trim().replace(/\s+/g, " ");

/**
 * Kilometres for display: one decimal below 10 km, whole kilometres above, in
 * the locale's number format ("7,4" in Dutch).
 */
export function formatKilometers(meters: number, locale: string): string {
  const km = meters / 1000;
  return new Intl.NumberFormat(locale, { maximumFractionDigits: km < 10 ? 1 : 0 }).format(Math.max(km, 0.1));
}

/** Human-readable dimensions/weight for the message. */
export function formatDimensions(data: QuoteRequest, notSure: string): string {
  if (data.dimensionsUnsure) return notSure;
  return `${[data.length, data.width, data.height].map(clean).join(" × ")} cm`;
}

export function formatWeight(data: QuoteRequest, notSure: string): string {
  return data.weightUnsure ? notSure : `${clean(data.weight)} kg`;
}

/**
 * Structured, localized WhatsApp message (plain text, one field per line).
 * `distanceText` is the driving distance when Google returned one for exactly
 * these two addresses (D-073); the line names its source and is left out otherwise.
 */
export function buildQuoteMessage(
  data: QuoteRequest,
  labels: QuoteMessageLabels,
  goodsTypeName: string,
  distanceText?: string,
): string {
  const lines = [
    labels.title,
    "",
    `${labels.name}: ${clean(data.name)}`,
    `${labels.phone}: ${clean(data.phone)}`,
    "",
    `${labels.pickup}: ${clean(data.pickup)}`,
    `${labels.delivery}: ${clean(data.delivery)}`,
    ...(distanceText ? [`${labels.distance}: ${distanceText} (Google Maps)`] : []),
    "",
    `${labels.goodsType}: ${goodsTypeName}`,
  ];
  if (data.description.trim()) lines.push(`${labels.description}: ${data.description.trim()}`);
  lines.push(
    `${labels.dimensions}: ${formatDimensions(data, labels.notSure)}`,
    `${labels.weight}: ${formatWeight(data, labels.notSure)}`,
    "",
    labels.photos,
  );
  return lines.join("\n");
}

export function whatsappUrl(number: string, message: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
