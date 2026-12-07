# Architecture

Decisions referenced by ID are in [decision-log.md](decision-log.md).

## Stack (APPROVED, D-020)
Next.js 16.5.1 (App Router, Turbopack), React 19.3.1, TypeScript 5.9 (strict), Tailwind CSS 4.3 via `@tailwindcss/turbopack`, ESLint 10, npm. `next.config.ts` enables `cacheComponents` and `partialPrefetching` (from project setup). Additional runtime dependency: `@phosphor-icons/react` 2.1.10 (icons, D-016). It is imported per icon from `dist/ssr/*` in Server Components, so it ships no client JavaScript.

## Directory layout
```
src/
  proxy.ts                      Locale redirect for paths without /en or /nl
  app/
    globals.css                 Design tokens (primitives + semantic @theme), base styles, component utilities
    [lang]/
      layout.tsx                Root layout: <html lang>, font, SiteHeader, static params, metadata
      page.tsx                  Home page (placeholder content for now)
  components/
    ui/                         Shared generic primitives: ButtonLink, Container
    brand/                      Logo (light/dark tone)
    language-switcher/          LanguageDropdown (client, desktop), LanguageList (server, menus/footer)
    site-header/                Navbar composition (server) + MobileMenu (client)
  config/
    navigation.ts               Section ids, primary nav items, quote anchor (shared by header, sections, footer)
  lib/
    cx.ts                       Class-name joiner
  i18n/
    config.ts                   locales, defaultLocale, hasLocale (safe for client and server)
    dictionaries.ts             getLocale / getDictionary (server only, via next/root-params)
    messages/en.json, nl.json   UI copy per locale
public/images/brand/, public/images/vehicles/, public/audio/
docs/
```
**Shared first** (D-025): anything likely to be reused (buttons, containers, logo, language switching, navigation data) lives in a shared folder, and feature folders (`site-header`, later `hero`, `services` …) only compose it. Shared components stay small and typed, take content as props (no copy inside), and are Server Components unless they need state.

## Rendering
- Server Components by default. Client components: `MobileMenu` (open/close; its content is server-rendered and passed as `children`) and `LanguageDropdown` (open/close). Both are small and hold UI state only.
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
All under `public/images/`. Raster files are lossless WebP masters; `next/image` serves resized, optimized variants. Owner-supplied set from 2026-12-07 (corrected version).

| File | Size (px) | Bytes | Notes |
|---|---|---|---|
| brand/ribal-logo.webp / .svg | 721×211 | 12,392 | Approved logo: `#10200F` green + gold, transparent. For light backgrounds. |
| brand/ribal-logo-dark-transparent.webp / .svg | 721×211 | 12,370 | Cream + gold, transparent. For dark backgrounds (used in the navbar). |
| brand/ribal-logo-dark.webp / .svg | 895×326 | 14,870 | Logo on a `#10200F` rounded panel; corners transparent. |
| vehicles/ford-transit-white-ribal.webp | 1153×776 | 303,132 | Branded (green + gold logo). Owner-suggested primary hero vehicle. |
| vehicles/mercedes-sprinter-black-ribal.webp | 1043×600 | 228,638 | Branded (cream + gold logo). |
| vehicles/ford-transit-white.webp | 1153×776 | 294,238 | Unbranded. |
| vehicles/mercedes-sprinter-black.webp | 1043×600 | 219,502 | Unbranded. |

Vehicles: transparent background, tightly cropped, **facing left**, wheels on the bottom edge, body fully opaque (verified: only outline pixels are semi-transparent). Logo colors per the asset notes: green `#10200F`, gold `#C59943`, cream `#FBF3E9`. The SVGs are auto-traced from the raster (scripts/external references checked: none) and are fine up to ~3× display size. Replace them with the designer's original vector when available.

Open asset items: monogram, favicon, original vector logo, horn audio (`van-horn.mp3`, licensed, < 1 s), and rights confirmation for the vehicle renders and manufacturer badges.

## Commands
`npm run dev`, `npm run typecheck` (`next typegen && tsc --noEmit`), `npm run lint`, `npm run build`, `npm run start`.
