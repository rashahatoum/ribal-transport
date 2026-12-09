/**
 * Quote request model: step definitions, validation and the WhatsApp handoff
 * message. Pure functions only (no React), so the rules are easy to test and to
 * reuse when Maps or a server step are added later. Nothing here stores or
 * sends personal data; the customer sends the message from WhatsApp.
 */

export const quoteSteps = ["contact", "route", "shipment", "review"] as const;
export type QuoteStep = (typeof quoteSteps)[number];

export const goodsTypes = ["furniture", "moving", "boxes", "appliances", "business", "other"] as const;
export type GoodsType = (typeof goodsTypes)[number];

export type QuoteRequest = {
  name: string;
  phone: string;
  /** Manual single-line addresses for now; a Places autocomplete can fill these later. */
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
    case "review":
      break;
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
  goodsType: string;
  description: string;
  dimensions: string;
  weight: string;
  notSure: string;
  photos: string;
};

const clean = (value: string) => value.trim().replace(/\s+/g, " ");

/** Human-readable dimensions/weight, shared by the review step and the message. */
export function formatDimensions(data: QuoteRequest, notSure: string): string {
  if (data.dimensionsUnsure) return notSure;
  return `${[data.length, data.width, data.height].map(clean).join(" × ")} cm`;
}

export function formatWeight(data: QuoteRequest, notSure: string): string {
  return data.weightUnsure ? notSure : `${clean(data.weight)} kg`;
}

/** Structured, localized WhatsApp message (plain text, one field per line). */
export function buildQuoteMessage(
  data: QuoteRequest,
  labels: QuoteMessageLabels,
  goodsTypeName: string,
): string {
  const lines = [
    labels.title,
    "",
    `${labels.name}: ${clean(data.name)}`,
    `${labels.phone}: ${clean(data.phone)}`,
    "",
    `${labels.pickup}: ${clean(data.pickup)}`,
    `${labels.delivery}: ${clean(data.delivery)}`,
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
