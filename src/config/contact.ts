/** Business details (docs/content.md). */
export const company = {
  name: "Ribal Transport",
  /** Chamber of Commerce number, confirmed by the owner (2026-12-09). */
  kvk: "42051632",
} as const;

/**
 * Phone and WhatsApp number from the company card: shown in the footer and the
 * legal pages, and the WhatsApp target of the quote form.
 */
export const businessPhone = {
  /** International format without "+" or spaces (wa.me, tel:). */
  number: "31685006433",
  display: "+31 6 85 00 64 33",
} as const;

/** Business email address (owner, 2026-12-22): footer, legal pages, structured data. */
export const businessEmail = "info@ribaltransport.nl";
