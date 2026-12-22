/** Business details (docs/content.md). */
export const company = {
  name: "Ribal Transport",
  /** Registered name (owner, 2026-12-22): legal pages, copyright line, structured data. */
  legalName: "Ribal Transport NL V.O.F.",
  /** Chamber of Commerce number, confirmed by the owner (2026-12-09). */
  kvk: "42051632",
  /** VAT identification number (btw-id), as given by the owner on 2026-12-22. */
  vat: "NL869484916B0",
  /** Business address (owner, 2026-12-22): footer, legal pages, structured data. */
  address: {
    street: "Hertogshoef 218",
    postalCode: "4941 KJ",
    city: "Raamsdonksveer",
    countryCode: "NL",
  },
} as const;

/** The address on one line, in the Dutch order. */
export const companyAddressLine = `${company.address.street}, ${company.address.postalCode} ${company.address.city}`;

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
