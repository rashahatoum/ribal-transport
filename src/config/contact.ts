/** Business details (docs/content.md). */
export const company = {
  name: "Ribal Transport",
  /** Chamber of Commerce number, confirmed by the owner (2026-12-09). */
  kvk: "42051632",
} as const;

/** Phone and WhatsApp number from the company card, shown in the footer and the privacy page. */
export const businessPhone = {
  /** International format without "+" or spaces (wa.me, tel:). */
  number: "31685006433",
  display: "+31 6 85 00 64 33",
} as const;

/**
 * WhatsApp target of the quote form.
 * TEMPORARY test number from the owner (D-038). Restore `businessPhone.number`
 * before launch; until then the footer and the form use different numbers on purpose.
 */
export const quoteWhatsapp = {
  number: "31611954709",
} as const;
