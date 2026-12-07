# Architecture

Decisions referenced by ID are in [decision-log.md](decision-log.md).

## Stack (APPROVED, D-020)
Next.js 16.5.1 (App Router, Turbopack), React 19.3.1, TypeScript 5.9 (strict), Tailwind CSS 4.3 via `@tailwindcss/turbopack`, ESLint 10, npm. `next.config.ts` enables `cacheComponents` and `partialPrefetching` (from project setup). No additional runtime dependencies.

## Directory layout
```
src/
  proxy.ts                      Locale redirect for paths without /en or /nl
  app/
    globals.css                 Tailwind import, design tokens (@theme), base styles, utilities
    [lang]/
      layout.tsx                Root layout: <html lang>, font, SiteHeader, static params, metadata
      page.tsx                  Home page (placeholder content for now)
  components/
    site-header/                Navbar (server) + mobile menu (client) + language switcher (server)
  i18n/
    config.ts                   locales, defaultLocale, hasLocale (safe for client and server)
    dictionaries.ts             getLocale / getDictionary (server only, via next/root-params)
    messages/en.json, nl.json   UI copy per locale
public/imgs/brand/, public/imgs/vehicles/, public/audio/
docs/
```
Components are grouped by feature (`components/<feature>/`). Shared primitives get extracted only when a second real use appears.

## Rendering
- Server Components by default. The only client component so far is `MobileMenu` (open/close state). Its menu content is rendered on the server and passed in as `children`.
- Both locales are prerendered as static HTML (`generateStaticParams` in the root layout). With Cache Components, `generateStaticParams` must return at least one param and `dynamicParams` is not supported. Unknown locale values call `notFound()`.

## Localization
PROPOSED (D-022, D-023).
- Locale lives in the URL: `/en`, `/nl`. `[lang]` is the root segment, so `lang` is a root param that any Server Component can read via `next/root-params`, with no prop drilling.
- `src/proxy.ts` redirects paths without a locale prefix (e.g. `/`) to the best match from `Accept-Language`, falling back to `nl`. It ignores `_next` and any path with a file extension (public assets).
- Copy lives in `src/i18n/messages/*.json`. `en.json` defines the `Dictionary` type and `nl.json` must match it (type-checked).
- Components never hardcode user-facing text. The brand name and language self-names ("English", "Nederlands") are the only fixed strings, and they are also kept in messages.
- Language switching links to the other locale's home (`/en`, `/nl`). The page is a single route, so no path mapping is needed yet.
- Known limitation: the chosen language is not remembered. Visiting `/` again re-negotiates from `Accept-Language`. A cookie-based preference is a possible later addition.
- Dutch strings are drafts until reviewed (see [content.md](content.md)).

## Planned integrations
None implemented yet.
- **WhatsApp handoff (APPROVED direction):** build a URL-encoded structured message → `https://wa.me/31685006433?text=…`; review step before opening; graceful fallback if WhatsApp cannot open; never claim the message was sent.
- **Google Maps (PENDING, D-006):** proposed Places API (New) autocomplete + Routes API driving distance through a server Route Handler with a server-side key. Restricted browser key only if needed. Billing/quota limits; manual address fallback. Never fabricate distance on failure. GDPR and Google terms review before launch.
- **Vehicle animation/audio:** CSS transform keyframes in a small client component; audio loaded on interaction only; respects reduced motion; no animation libraries.

## Assets
| File | Size (px) | Bytes | Alpha | Notes |
|---|---|---|---|---|
| brand/ribal-logo-transparent.webp | 721×211 | 26,510 | yes | Ivory + gold; for dark backgrounds (used in navbar) |
| brand/ribal-logo-green.webp | 721×211 | 12,006 | yes | Single-color olive; the gold arc is not gold in this version |
| brand/ribal-logo.webp | 895×326 | 18,458 | corners | Logo inside a rounded dark-olive panel |
| vehicles/ford-transit-white-ribal.webp | 1153×776 | 109,710 | yes | Ribal-branded; vehicle body alpha ≈ 99% |
| vehicles/ford-transit-white.webp | 1153×776 | 105,064 | yes | Unbranded |
| vehicles/mercedes-sprinter-black.webp | 1043×600 | 84,396 | yes | Unbranded; vehicle body alpha ≈ 99% |

All files are lossy WebP. Open asset items: a full-color light logo (olive + gold on transparent), vector (SVG) logo and monogram, favicon, a Ribal-branded Mercedes, and rights confirmation for the vehicle renders and manufacturer badges.

## Commands
`npm run dev`, `npm run typecheck` (`next typegen && tsc --noEmit`), `npm run lint`, `npm run build`, `npm run start`.
