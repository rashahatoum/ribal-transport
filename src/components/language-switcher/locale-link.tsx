"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentPropsWithoutRef } from "react";
import { hasLocale, type Locale } from "@/i18n/config";

/**
 * The current page in another language: swaps the locale segment and keeps
 * the rest of the path (`/nl/terms` → `/en/terms`).
 */
export function localizedPath(pathname: string | null, locale: Locale): string {
  const segments = (pathname ?? "").split("/");
  if (!segments[1] || !hasLocale(segments[1])) return `/${locale}`;
  segments[1] = locale;
  return segments.join("/");
}

type LocaleLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "hrefLang" | "lang"> & {
  locale: Locale;
};

/** Link to the page the visitor is on, in `locale`. Shared by every language switcher. */
export function LocaleLink({ locale, ...props }: LocaleLinkProps) {
  const pathname = usePathname();
  return <Link href={localizedPath(pathname, locale)} hrefLang={locale} lang={locale} {...props} />;
}
