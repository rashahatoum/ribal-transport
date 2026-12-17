/** Production origin, registered by the owner (decision log D-061). */
const productionUrl = "https://ribaltransport.nl";

const defaultUrl = process.env.NODE_ENV === "production" ? productionUrl : "http://localhost:3000";

/**
 * Public origin of the site, used for canonical URLs, the sitemap and social
 * images. Production builds use the production domain; set `SITE_URL` to
 * override it (e.g. for a preview deployment on another host).
 */
export const siteUrl = (process.env.SITE_URL ?? defaultUrl).replace(/\/+$/, "");

/** Social preview image (1200×630), generated from the logo and the branded van. */
export const ogImage = { url: "/images/og/ribal-transport-og.jpg", width: 1200, height: 630 } as const;
