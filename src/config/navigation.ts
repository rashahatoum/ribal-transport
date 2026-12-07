/**
 * Landing-page section anchors. Sections use these as their `id`, and the
 * header (and later the footer) link to them, so anchors never drift apart.
 */
export const sectionIds = {
  quote: "quote",
  services: "services",
  howItWorks: "how-it-works",
  about: "about",
  faq: "faq",
} as const;

/** Primary navigation in landing-page order. `key` maps to `header.nav.*` messages. */
export const primaryNav = [
  { key: "services", href: `#${sectionIds.services}` },
  { key: "howItWorks", href: `#${sectionIds.howItWorks}` },
  { key: "about", href: `#${sectionIds.about}` },
  { key: "faq", href: `#${sectionIds.faq}` },
] as const;

export const quoteHref = `#${sectionIds.quote}`;
