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

/**
 * Absolute link to a home-page anchor, for places that also render on other
 * pages (header, footer). `/nl#faq` only scrolls when already on `/nl`.
 */
export function homeAnchor(locale: string, hash: string): string {
  return `/${locale}${hash}`;
}
