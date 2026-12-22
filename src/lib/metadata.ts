import type { Metadata } from "next";
import { ogImage } from "@/config/site";
import { defaultLocale, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

const ogLocales: Record<Locale, string> = { en: "en_GB", nl: "nl_NL" };

type PageMetadataOptions = {
  locale: Locale;
  dict: Dictionary;
  /** Path after the locale, e.g. "" for home or "/privacy". */
  path: string;
  /** Full document title (already including the brand). */
  title: string;
  description: string;
};

/**
 * Metadata of a page below the home page (privacy, terms): its own short title
 * (the layout's template adds the brand) plus the shared fields below.
 */
export function subpageMetadata(options: Omit<PageMetadataOptions, "title"> & { metaTitle: string }): Metadata {
  const { metaTitle, ...page } = options;
  return { title: metaTitle, ...pageMetadata({ ...page, title: `${metaTitle} | ${page.dict.metadata.title}` }) };
}

/** Canonical URL, language alternates, Open Graph and Twitter fields for one localized page. */
export function pageMetadata({ locale, dict, path, title, description }: PageMetadataOptions): Metadata {
  const languages = Object.fromEntries(locales.map((code) => [code, `/${code}${path}`]));

  return {
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { ...languages, "x-default": `/${defaultLocale}${path}` },
    },
    openGraph: {
      type: "website",
      siteName: dict.metadata.title,
      title,
      description,
      url: `/${locale}${path}`,
      locale: ogLocales[locale],
      alternateLocale: locales.filter((code) => code !== locale).map((code) => ogLocales[code]),
      images: [{ ...ogImage, alt: dict.metadata.ogImageAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
  };
}
