export const locales = ["en", "nl"] as const;

export type Locale = (typeof locales)[number];

/** Dutch is the primary launch-market language. */
export const defaultLocale: Locale = "nl";

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
