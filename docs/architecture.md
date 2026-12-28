# Architecture

Decisions referenced by ID are in [decision-log.md](decision-log.md).

## Stack (APPROVED, D-020)
Next.js 16.5.1 (App Router, Turbopack), React 19.3.1, TypeScript 5.9 (strict), Tailwind CSS 4.3 via `@tailwindcss/turbopack`, ESLint 10, npm. `next.config.ts` enables `cacheComponents` and `partialPrefetching` (from project setup). Additional runtime dependency: `@phosphor-icons/react` 2.1.10 (icons, D-016). It is imported per icon from `dist/ssr/*` in Server Components, so it ships no client JavaScript.

## Directory layout
```
src/
  proxy.ts                      Locale redirect for paths without /en or /nl (skips /api, _next and files)
  app/
    api/address/suggest/route.ts  POST: address suggestions (Places API (New) Autocomplete), server-side key
    api/address/reverse/route.ts  POST: coordinates → address (Geocoding API), server-side key
    api/address/distance/route.ts POST: two address texts → driving distance in metres (Routes API), server-side key
    globals.css                 Design tokens (primitives + semantic @theme), base styles, component utilities
    [lang]/
      layout.tsx                Root layout: <html lang>, font, SiteHeader, static params, metadata
      page.tsx                  Home page: hero, quote, services, how it works, why us, about, FAQ, JSON-LD
      privacy/page.tsx          Privacy policy (LegalDocument + `privacy.*` messages)
      terms/page.tsx            Terms and conditions (LegalDocument, numbered sections + `terms.*` messages)
      not-found.tsx             Not-found page in the site layout and language (D-083)
      [...rest]/page.tsx        Catch-all: calls notFound() for every unknown path below a locale
  components/
    services-section/           ServicesSection (#services): intro, service cards, CTA
    how-it-works-section/       HowItWorksSection (#how-it-works): intro, four-step timeline, CTA
    why-us-section/             WhyUsSection: card slogan, six brand values (IconCard plain)
    about-section/              AboutSection (#about): owner photo + owner text
    faq-section/                FaqSection (#faq, server) + FaqSlider (client: scroll-snap track, buttons, counter, wheel roll) + QuestionPicker (client: jump list in the site's look, D-085)
    ui/                         Shared generic primitives: ButtonLink, Container, TextField/SelectField/TextAreaField, StepProgress, IconCard, StepTimeline, LegalDocument (long-form legal page: intro, titled sections, optional bullet list, `{placeholder}` values)
    brand/                      Logo (light/dark tone); VanCard (van-shaped card + CSS module: cab, wheels, bob)
    language-switcher/          LanguageDropdown (client, desktop), LanguageList (server, menus/footer), LocaleLink (client: link to the same page in another locale, D-077)
    site-header/                Navbar composition (server) + MobileMenu (client) + NavLinks (client: marks the section being read, D-078)
    quote-bar/                  QuoteBar (server) + QuoteBarShell (client): phone-only bottom bar on the home page (D-079)
    site-footer/                Footer: CTA band, link columns, contact, KvK, privacy, terms, language (server)
    seo/                        BusinessJsonLd (schema.org structured data, server)
    vehicle-drive-in/           VehicleDriveIn (server) + DriveInButton (client) + CSS module with the keyframes
    quote-form/                 QuoteForm (client): steps, validation display, WhatsApp handoff; AddressField (client): plain input, or combobox with suggestions + "Use my location" when the lookup is enabled
    hero/                       Hero section composition (server)
    quote-section/              Quote section (#quote): intro + form card (server)
  config/
    navigation.ts               Section ids, primary nav items, quote anchor (shared by header, sections, footer)
    vehicles.ts                 Vehicle photos, wheel-layer geometry, drive-in timing, horn (typed)
    services.ts                 The five services: message key + Phosphor icon name + the goods type the quote form preselects (D-090), in card order
    contact.ts                  Company name, registered name, address, KvK, VAT number, the business phone/WhatsApp number (wa.me format and display) and the business email
  lib/
    cx.ts                       Class-name joiner
    audio-cue.ts                Shared Web Audio context: unlock in a gesture, play later, fail silently
    quote-request.ts            Quote model: steps, validation, WhatsApp message and URL (pure functions)
    address-lookup.ts           Server only: Google calls (suggestAddresses, reverseGeocode, drivingDistance), limits, `addressLookupEnabled()`
    address-api.ts              Server only: guards shared by the address Route Handlers (key present, same origin, rate limits), JSON helpers
    rate-limit.ts               In-memory fixed-window rate limiter
  i18n/
    config.ts                   locales, defaultLocale, hasLocale (safe for client and server)
    dictionaries.ts             getLocale / getDictionary (server only, via next/root-params)
    messages/en.json, nl.json   UI copy per locale
public/images/brand/, public/images/vehicles/(wheels/), public/images/about/ (owner photo, WebP), public/images/certifications/ (NIWO mark, D-092), public/audio/
reference/                      Owner-supplied motion reference: drive-in-demo.html, vehicle-wheels.json, ASSETS.md
print/business-card/            Business card (D-091), not part of the site: card.html (self-contained source, mm units, 3 mm bleed), fonts/, the print PDF, previews
docs/
```
**Shared first** (D-025): anything likely to be reused (buttons, containers, logo, language switching, navigation data) lives in a shared folder, and feature folders (`site-header`, later `hero`, `services` …) only compose it. Shared components stay small and typed, take content as props (no copy inside), and are Server Components unless they need state.

## Rendering
- Server Components by default. Client components: `MobileMenu` (open/close; its content is server-rendered and passed as `children`), `LanguageDropdown` (open/close) and `DriveInButton` (drive state + horn; the photo and wheel layers are server-rendered `children`). All are small and hold UI state only. Added by the UX pass (D-077–D-079): `LocaleLink` (reads the pathname), `NavLinks` and `QuoteBarShell` (one IntersectionObserver each; the bar's content is server-rendered `children`). `QuoteBarShell` hides the bar while any element marked `data-quote-bar-hide` (hero CTA, `#quote`, footer) is on screen; a 100px top margin on the observer leaves out the strip under the sticky navbar. Second pass (D-085–D-090): `QuestionPicker` is the only new client component. The timeline trip (`components/ui/step-timeline.module.css`) and the `reveal` utility are CSS scroll-driven animations with no script. A service card names its goods type in `data-quote-goods`; `QuoteForm` listens for clicks on such links at document level and preselects the type, so the server-rendered cards and the client form need no shared state.
- Both locales are prerendered as static HTML (`generateStaticParams` in the root layout). With Cache Components, `generateStaticParams` must return at least one param and `dynamicParams` is not supported. Unknown locale values call `notFound()`. Unknown paths below a valid locale reach `[lang]/[...rest]/page.tsx`, which calls `notFound()` so that `[lang]/not-found.tsx` renders inside the root layout (D-083). The response has status 404 and `noindex`; the HTML sent is the framework's error shell and the page is drawn in the browser, so it needs JavaScript. Paths under `/api` are not affected.

## Localization
APPROVED by D-067 (D-022, D-023).
- Locale lives in the URL: `/en`, `/nl`. `[lang]` is the root segment, so `lang` is a root param that any Server Component can read via `next/root-params`, with no prop drilling.
- `src/proxy.ts` redirects paths without a locale prefix (e.g. `/`) to the best match from `Accept-Language`, falling back to `nl`. It ignores `/api`, `_next` and any path with a file extension (public assets).
- Copy lives in `src/i18n/messages/*.json`. `en.json` defines the `Dictionary` type and `nl.json` must match it (type-checked).
- Components never hardcode user-facing text. The brand name and language self-names ("English", "Nederlands") are the only fixed strings, and they are also kept in messages.
- Language switching keeps the current page: `LocaleLink` replaces the locale segment of the pathname (`/nl/terms` → `/en/terms`) (D-077). All routes exist in both locales under the same path, so no path mapping is needed.
- Known limitation: the chosen language is not remembered. Visiting `/` again re-negotiates from `Accept-Language`. A cookie-based preference is a possible later addition.
- Dutch strings were written as translations and accepted by the owner on 2026-12-22 (D-070; see [content.md](content.md)).
- The legal pages keep one URL per locale (`/privacy`, `/terms`); their Dutch text prevails over the English one (stated in the terms).

## Vehicle drive-in
Motion APPROVED (D-026); implementation APPROVED by D-067 (D-027, D-028). `VehicleDriveIn` ports the approved `reference/drive-in-demo.html` 1:1 (verified frame by frame, max difference 0.0004).
- **Layers:** `button` → `.body` (drive-in `translateX`, ground shadow `::before`) → `.chassis` (suspension) → photo (`next/image`) + per wheel a rim layer (inner image rotates) and a blur layer. Each wheel layer is a square centred on the hub with `translate(-50%,-50%) rotate(planeRotateDeg) scaleX(planeScaleX)`, projecting the circular rim onto the wheel ellipse.
- **Values:** geometry, duration, easing and travel come from `config/vehicles.ts` as CSS custom properties; keyframe percentages live in the CSS module. Rim spin = `spinDegPerVehicleWidth × travel`.
- **Props:** `vehicle`, `priority` (preload), `labels`, `sizes`, `clip` (false when an ancestor clips, as in the hero), `autoPlay` (D-026b).
- **Autoplay:** the `driving` class is server-rendered, so the drive starts as soon as CSS applies, before hydration (no static frame followed by a jump). After hydration an effect waits for the body's animation `finished` promise (it may already be done) and releases the busy state. No horn on load: there is no gesture, so no `AudioContext` exists yet.
- **State:** a `driving` flag adds the class; activations while driving are ignored; it clears on the `animationend` of `.body` itself (target + its computed animation name, because module keyframe names are hashed). Removing the class after the end changes nothing visually, so replays restart cleanly.
- **Horn:** `lib/audio-cue.ts`. On the click (inside the gesture) it creates/resumes one shared `AudioContext` and starts fetch + `decodeAudioData` once (cached per file). On `animationend` it plays the buffer once (gain 0.5); a cue never overlaps itself. Missing file, decode error or no Web Audio = silence (one `console.info` in development only). Nothing loads before the first interaction.
- **Reduced motion:** no driving class (checked in JS) and wheel layers `display: none`; the horn still plays on activation.
- **Images:** the photo uses `preload` when it is the hero LCP image; wheel layers are `next/image` `unoptimized` (small 2× masters), rendered only for the selected vehicle.
- **Used in:** `components/hero/hero.tsx` (the temporary demo route was removed).

## Quote form and WhatsApp handoff
Implemented (D-036). The form itself is client-side only: no storage, no analytics, no logging of personal data; the only server calls are the optional address lookups below. `QuoteForm` holds the values in React state; `lib/quote-request.ts` validates each step and builds the message; the last step's submit opens the `wa.me` URL with `window.open` (`noopener`) inside the user gesture. Fallback: a normal "Open WhatsApp again" link in the status panel. When a driving distance is known for the current addresses it is passed to `buildQuoteMessage` as an extra line (D-073).

## Address lookup (D-072)
Optional; on only when `GOOGLE_MAPS_API_KEY` is set **at build time** (the quote section is prerendered, so `addressLookupEnabled()` is evaluated during `npm run build`; after adding or removing the key, redeploy). Without it `AddressField` renders the plain input and both endpoints answer 503.

- **Browser → our server only.** `AddressField` posts `{ input, language }` to `/api/address/suggest` (300 ms debounce, from 3 characters, stale requests aborted) and `{ latitude, longitude, language }` (rounded to 5 decimals) to `/api/address/reverse` after `navigator.geolocation.getCurrentPosition`. The browser never talks to Google and never receives the key.
- **Server → Google.** `lib/address-lookup.ts`: `POST places.googleapis.com/v1/places:autocomplete` (`X-Goog-Api-Key`, field mask `suggestions.placePrediction.text.text`, `regionCode: nl`, no session token, no Place Details) and `GET maps.googleapis.com/maps/api/geocode/json?latlng=…` (`pickAddress()`: a street address, premise or sub-premise first, then a street name; never a business, landmark, plus code or PO box). 4 s timeout, `cache: "no-store"`.
- **Guards** (`lib/address-api.ts`): 503 without a key; 403 unless `Sec-Fetch-Site: same-origin` or an `Origin` equal to the request host; 400 for invalid input (3–120 characters, finite coordinates in range, body ≤ 1,000 characters); 429 above 60 suggestions / 10 lookups per minute per IP (first `X-Forwarded-For` entry) or above the daily cap of 1,000 / 300 calls to Google; 502 when Google fails. The counters live in memory per server process, so a restart resets them and they are a brake, not a guarantee: the hard limit is the quota set on the key in Google Cloud.
- **Privacy and logging:** nothing is stored; responses are `no-store`; only the failure status is logged, plus Google's own explanation when it refuses the key (API not enabled, restriction, quota); never the input, coordinates, URL or key.
- **Failure behavior:** suggestions fail silently (the customer keeps typing); a failed or refused location shows a message and leaves the field as it was. The typed address is always accepted.
- **Attribution:** the text "Google Maps" (`translate="no"`, weight 400, token `fg-attribution`) under the suggestion list and under a location-filled address, as Google's policy requires when no map is shown.
- **Accessibility:** WAI-ARIA combobox with a listbox popup (`aria-expanded`, `aria-controls`, `aria-activedescendant`), arrow keys / Enter / Escape, a polite live region with the number of suggestions, 44 px options.

## Driving distance (D-073)
Same switch, key, guards and logging rules as the address lookup. `QuoteForm.loadDistance()` posts `{ origin, destination, language }` to `/api/address/distance` when the route step is completed, once per pair of cleaned address texts (a failed request may be retried on the next visit to the step; a newer request aborts the older one). The server calls `POST routes.googleapis.com/directions/v2:computeRoutes` (`origin.address` / `destination.address`, `travelMode: DRIVE`, `routingPreference: TRAFFIC_UNAWARE`, `regionCode: nl`, field mask `routes.distanceMeters` plus `geocodingResults.{origin,destination}.{partialMatch,type}`, 6 s timeout) and answers `{ meters: number | null }`. `null` means no route, or an address that is not located well enough (D-075): `isLocated()` requires a full match and either an area type from Google (town, district, postcode) or a text that names its town (`namesTown()`: Dutch postcode, town after a comma, or town after the house number). Limits: both texts 5–200 characters; 10 requests per minute per IP; 500 calls to Google per day.

The request is made a step early on purpose: `window.open` for WhatsApp must run inside the final submit click, so the handler cannot wait for a network answer. The state keeps the two address texts with the metres, and the distance is used only while they still match the form, so an edited address can never carry an old distance. `formatKilometers()` in `lib/quote-request.ts` formats the value; without an answer nothing is shown and the message has no distance line. Never fabricate a distance.

## Assets
All under `public/images/`. Raster files are lossless WebP masters; `next/image` serves resized, optimized variants. Owner-supplied set from 2026-12-07 (corrected version), updated by the drive-in package (`ribal-assets (2).zip`, 21:14): branded vans with a larger, full-side logo, plus wheel layers. Package notes: [reference/ASSETS.md](../reference/ASSETS.md).

| File | Size (px) | Bytes | Notes |
|---|---|---|---|
| brand/ribal-logo.webp / .svg | 721×211 | 12,392 | Approved logo: `#10200F` green + gold, transparent. For light backgrounds. |
| brand/ribal-logo-dark-transparent.webp / .svg | 721×211 | 12,370 | Cream + gold, transparent. For dark backgrounds (used in the navbar). |
| brand/ribal-logo-dark.webp / .svg | 895×326 | 14,870 | Logo on a `#10200F` rounded panel; corners transparent. |
| vehicles/ford-transit-white-ribal.webp | 1153×776 | 305,334 | Branded (green + gold logo, full side width). Primary hero vehicle. |
| vehicles/mercedes-sprinter-black-ribal.webp | 1043×600 | 230,442 | Branded (cream + gold logo, full side width). |
| vehicles/ford-transit-white.webp | 1153×776 | 294,238 | Unbranded. |
| vehicles/mercedes-sprinter-black.webp | 1043×600 | 219,502 | Unbranded. |
| vehicles/wheels/*-{front,rear}-{rim,blur}.webp | 281² / 230² (Transit), 211² / 176² (Sprinter) | 12–55 KB each | Drive-in wheel layers (2×, transparent); geometry in `config/vehicles.ts`. Also fit the unbranded vans. |

Vehicles: transparent background, tightly cropped, **facing left**, wheels on the bottom edge, body fully opaque (verified: only outline pixels are semi-transparent). Logo colors per the asset notes: green `#10200F`, gold `#C59943`, cream `#FBF3E9`. The SVGs are auto-traced from the raster (scripts/external references checked: none) and are fine up to ~3× display size. Replace them with the designer's original vector when available.

Open asset items: monogram, favicon, original vector logo, horn audio (`public/audio/van-horn.mp3`, licensed, < 1 s; the component already plays it once the file is added), and rights confirmation for the vehicle renders and manufacturer badges.

## Commands
`npm run dev`, `npm run typecheck` (`next typegen && tsc --noEmit`), `npm run lint`, `npm run build`, `npm run start`.
