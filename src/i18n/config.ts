export const locales = ["en", "nl"] as const;

export type Locale = (typeof locales)[number];

/** Short visible labels in the language switchers (owner choice, D-037). */
export const localeCodes: Record<Locale, string> = { en: "ENG", nl: "NL" };

/** Dutch is the primary launch-market language. */
export const defaultLocale: Locale = "nl";

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
