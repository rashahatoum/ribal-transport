/**
 * Public origin of the site, used for canonical URLs, the sitemap and social
 * images. Set `SITE_URL` (e.g. https://example.nl) in the hosting environment;
 * the production domain is not decided yet (see decision log).
 */
export const siteUrl = (process.env.SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");

/** Social preview image (1200×630), generated from the logo and the branded van. */
export const ogImage = { url: "/images/og/ribal-transport-og.jpg", width: 1200, height: 630 } as const;
