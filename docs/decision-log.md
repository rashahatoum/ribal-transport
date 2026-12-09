# Decision Log

Statuses: **APPROVED** (explicitly confirmed by the owner) · **PROPOSED** (recommendation awaiting approval; may already be implemented as a reversible choice) · **PENDING** (not decided) · **SUPERSEDED** (replaced; see link).

Requirements themselves live in [project-requirements.md](project-requirements.md); this log records decisions and their status. Newest entries at the bottom of each section.

## Scope and product

| ID | Decision | Status | Date | Source / notes |
|---|---|---|---|---|
| D-001 | Single landing page converting visitors to quote requests via WhatsApp. No accounts, admin dashboard, database, automatic pricing or payment in the MVP. | APPROVED | 2026-12-07 | project-requirements §1, §6 of 2026-12-07 brief |
| D-002 | Five services with EN/NL names (see [content.md](content.md#services)). | APPROVED | 2026-12-07 | project-requirements §3 |
| D-003 | Photos are not uploaded; the WhatsApp message reminds the customer to attach them in WhatsApp. | APPROVED | 2026-12-07 | project-requirements §4 |
| D-004 | Landing page structure 01–09 (Navbar → Footer). | PROPOSED | 2026-12-07 | Owner brief; open to refinement. See [user-flow.md](user-flow.md#landing-page-structure) |
| D-005 | Quote form fields, multi-step with progress indicator, review step before opening WhatsApp. | APPROVED | 2026-12-07 | project-requirements §4; validation rules PENDING |
| D-006 | Google Maps Places autocomplete + Routes distance. | PENDING (deferred by D-035) | 2026-12-07 | Requested; billing, keys, privacy and terms undecided. See [architecture.md](architecture.md#planned-integrations) |
| D-032 | Quote steps: 1 Details (name, phone) → 2 Route (pickup, delivery) → 3 Shipment (type, description, dimensions, weight) → 4 Review → WhatsApp. | APPROVED | 2026-12-09 | Owner: contact first |
| D-033 | Dimensions and weight are required (needed for pricing), with a "Not sure" option per group. | APPROVED | 2026-12-09 | Owner |
| D-034 | No ready-made size cards; manual dimensions only. | APPROVED | 2026-12-09 | Owner |
| D-035 | Addresses are entered manually (single line each) for now; Maps autocomplete and distance can replace the address input later. | APPROVED | 2026-12-09 | Owner. `AddressField` is the single swap point |
| D-036 | Quote form implementation: client component with in-memory state (no storage, no server), validation in `lib/quote-request.ts` (no form/validation library), shared `TextField`/`SelectField`/`TextAreaField`/`StepProgress`. Goods types: furniture, household move, boxes & parcels, appliances, business goods, other. Limits: dimensions ≤ 2000 cm, weight ≤ 20 000 kg, decimal comma accepted; phone 8–15 digits with optional `+`; address ≥ 5 characters. WhatsApp opens via a normal link (`target=_blank`); afterwards the page says WhatsApp *should* be open and offers the message to copy plus the number. | PROPOSED | 2026-12-09 | Goods-type list and copy await owner review |

## Brand and design

| ID | Decision | Status | Date | Source / notes |
|---|---|---|---|---|
| D-010 | Primary brand color `#10200F`; direction dark olive, warm beige/ivory, matte gold; premium minimal. | APPROVED | 2026-12-07 | project-requirements §5 |
| D-011 | Approved logo artwork must not be redesigned, distorted or modified. | APPROVED | 2026-12-07 | project-requirements §5 |
| D-012 | Brand assets in `public/imgs/` with owner-supplied filenames. | SUPERSEDED by D-018 | 2026-12-07 | Interim layout |
| D-018 | Corrected asset set in `public/images/brand/` and `public/images/vehicles/` (lossless WebP + traced SVG logos, branded Ford and Mercedes). Filenames match project-requirements §5. | APPROVED | 2026-12-07 | Supplied by the owner as the fix before pushing. See [architecture.md](architecture.md#assets) |
| D-013 | Secondary color tokens sampled from the logo (first pass). | SUPERSEDED by D-013b | 2026-12-07 | — |
| D-013b | Two-layer color system: palette primitives in `:root` plus semantic tokens (`canvas`, `surface`, `inverse`, `fg-*`, `line-*`, `accent-*`, status, disabled) as the only utilities. Owner's brief palette refined for AA: accent = logo gold `#C59943` (brief `#C9AC72`), gold text `#7A5D24` (brief `#947438` fails AA), muted `#5C6459` (brief `#687065` fails AA on beige), input border `#8E877A` (sand too faint). | PROPOSED (accent APPROVED via D-013c) | 2026-12-07 | Alternatives and ratios in [design-system.md](design-system.md#2-color) |
| D-013c | Accent gold = logo gold `#C59943` (not `#C9AC72`). | APPROVED | 2026-12-07 | Owner confirmed |
| D-014 | Single font family Manrope (variable, `next/font/google`). | PROPOSED | 2026-12-07 | Owner's preferred initial font. Alternatives evaluated: Plus Jakarta Sans (too common/soft), Sora (wide, techy, long Dutch words). [design-system.md](design-system.md#3-typography) |
| D-015 | Separate display font for the hero. | PENDING | 2026-12-07 | Default is Manrope 800; revisit with the hero only if needed |
| D-016 | Icon library: Phosphor Icons (`@phosphor-icons/react` 2.1.10), SSR deep imports, `regular` default / `bold` ≤ 16px. Installed as a runtime dependency. | PROPOSED | 2026-12-07 | Owner's preferred library, evaluated as suitable: transport icons, WhatsApp logo, weights, RSC build, 0 client JS. Alternative: Lucide (no brand icons). [design-system.md](design-system.md#4-icons) |
| D-017 | Navbar design (first version): solid full-width bar, diagonal EN/NL separator, 2px CTA radius. | SUPERSEDED by D-017b | 2026-12-07 | Owner feedback |
| D-017b | Navbar v2: floating glass bar (`glass-inverse`, 16px radius), rounder buttons (10px `rounded-control`), lane underline, gold CTA and numbered mobile menu kept. Its language segmented control is SUPERSEDED by D-017c; its olive glass color is SUPERSEDED by D-029 (beige); the floating bar itself is SUPERSEDED by D-029d. | APPROVED direction / PROPOSED details | 2026-12-07 | Owner asked for a rounder CTA, a better language switcher and a slightly glassy floating navbar; exact values (90% opacity, 20px blur, radii) await review. [design-system.md](design-system.md#navbar) |
| D-019 | Component styles as CSS `@utility` classes (`btn*`, `field`, `scheme-inverse`, `scheme-light`, `bar-ledger`, `lane-underline`, `nudge-icon`) instead of React wrapper components or a UI framework. | PROPOSED | 2026-12-07 | Works on `<a>` and `<button>`, zero JS, one source of truth. React components only when behavior is needed. |
| D-017c | Language switcher = dropdown (disclosure button: globe + current code + caret → list of language names with a gold check) on desktop; stacked language list in the mobile menu. | APPROVED | 2026-12-07 | Owner chose it from three previewed options (dropdown, single link to the other language, codes with gold dot) after rejecting the slash version and the segmented control |
| D-029 | Color roles: page background dark olive (`scheme-inverse` on `<body>`), navbar beige (`glass-light`: 94% beige glass, green + gold logo, ink links, light language dropdown). Replaces the olive glass bar of D-017b. Glass color SUPERSEDED by D-029b. | APPROVED (owner) / PROPOSED values (light dropdown) | 2026-12-07 | Owner: "navbar beige, site background olive". 94% keeps muted nav text ≥ 4.5:1 over olive (4.64) |
| D-029b | Navbar glass is warm white: 97% ivory `#FCFAF6` (muted text 5.54:1 over olive) instead of 94% beige, which read as grey over the olive page. | APPROVED direction (owner asked for white) / PROPOSED value | 2026-12-09 | Pure warm white `#FFFDF9` or cream `#FBF3E9` are one-value alternatives |
| D-029c | Navbar "parchment" glass: cream → beige gradient (97%), faint gold glow behind the logo, 1px gold hairline frame (35%), light inner top edge. | SUPERSEDED by D-029d | 2026-12-09 | Option A of three previewed |
| D-029d | Navbar "Ledger": full-width, solid, non-floating bar with a vertical cream → beige gradient, a gold dashed road-marking line on its bottom edge, a larger logo (40/48px), and an olive CTA (`ButtonLink variant="inverse"`, gold arrow). 64px mobile / 80px desktop. Replaces the floating bar of D-017b and the glass of D-029/D-029b/D-029c. | APPROVED (owner chose option B of three: A parchment, B ledger, C split capsules) / PROPOSED exact values | 2026-12-09 | Muted text 5.20:1 on beige |
| D-030b | The quote form moves out of the hero into its own section (`#quote`) right after it: intro left, form card right (desktop). Hero = text + CTA (5 cols) and a larger van (7 cols, into the gutter). Supersedes the form placement of D-030. | APPROVED (owner) / PROPOSED layout and copy | 2026-12-09 | Owner: bigger van on laptops, form in the next section |
| D-030 | Hero layout (form placement SUPERSEDED by D-030b): text + quote form on the left, the white Transit on the right facing the content (desktop ≥ `lg`); phones/tablets stack text → van → CTA to `#quote` → form. The van enters from the viewport edge (`overflow-x: clip` on the section). Quote form shown as a static visual placeholder (step 1 of 3: route), no logic. | One van + form beside it APPROVED (owner); arrangement and copy PROPOSED | 2026-12-07 | Owner: one white van, form on the other side, rough form for now |
| D-031 | Phones (< 640px): the van is cropped at the right screen edge just after the logo's R monogram and its gold arc (`cropEndPct` 78.1% in `config/vehicles.ts`). | APPROVED (owner) / PROPOSED reading of "the R" as the monogram, not the R of "RIBAL" | 2026-12-07 | One value to change if the other R is meant |
| D-025 | Shared building blocks: `components/ui` (`ButtonLink`, `Container`), `components/brand` (`Logo`), `components/language-switcher` (`LanguageDropdown`, `LanguageList`), `config/navigation.ts` (section ids, primary nav, quote anchor), `lib/cx.ts`. Feature folders (e.g. `site-header`) only compose them. | APPROVED direction / PROPOSED structure | 2026-12-07 | Owner: anything likely to be reused should be shared. See [architecture.md](architecture.md#directory-layout) |

## Technical

| ID | Decision | Status | Date | Source / notes |
|---|---|---|---|---|
| D-020 | Next.js App Router, TypeScript, Tailwind CSS, ESLint, npm, `src/` and `@/*`. | APPROVED | 2026-12-07 | project-requirements §9 |
| D-021 | Git workflow: temporary branch per task, descriptive commits, delete branch after merge and pulling `main`. | APPROVED | 2026-12-07 | Owner; see CLAUDE.md |
| D-022 | Localization with Next.js built-ins (`app/[lang]` + `next/root-params` + JSON dictionaries + Proxy redirect), no i18n library. | PROPOSED | 2026-12-07 | Avoids a dependency; next-intl remains an alternative. See [architecture.md](architecture.md#localization) |
| D-023 | Locales `en`, `nl`; `/` redirects by `Accept-Language`, falling back to `nl`. | PROPOSED | 2026-12-07 | Dutch is the primary launch language |
| D-024 | Desktop navigation breakpoint `nav` = 80rem (1280px) so Dutch labels fit on one line. | PROPOSED | 2026-12-07 | Verified by screenshot at 1280px |
| D-026 | Vehicle drive-in motion = `reference/drive-in-demo.html` (timing, easing, layering, keyframes, wheel layers, click-only, horn at the end, reduced-motion behavior). | APPROVED (click-only part SUPERSEDED by D-026b) | 2026-12-07 | Owner brief "Hero Vehicle Drive-In Animation Component" |
| D-026b | The hero van also drives in once on page load. Silent (browsers block sound before a user gesture); click/tap still replays with the horn; reduced motion keeps it static. | APPROVED | 2026-12-07 | Owner request after seeing the demo |
| D-027 | Drive-in implementation: `components/vehicle-drive-in` (server wrapper + `DriveInButton` client island + CSS module), typed `config/vehicles.ts`, `lib/audio-cue.ts` (Web Audio, unlocked in the gesture, silent on failure); no dependencies. Component API `vehicle`, `priority`, `labels`, `sizes`. | PROPOSED | 2026-12-07 | See [architecture.md](architecture.md#vehicle-drive-in) |
| D-028 | Drive-in details chosen during implementation: focus ring uses the context-aware `--focus-ring` (dark gold `#7A5D24` on light backgrounds) instead of `#C59943`, because logo gold on ivory is below the 3:1 focus-indicator contrast; default `sizes` = `(min-width: 80rem) 640px, (min-width: 64rem) 45vw, 92vw`; optional visible hint linked with `aria-describedby`; the vans from the drive-in package (larger full-side logo) replace the previous branded files. | PROPOSED | 2026-12-07 | Reversible; awaits owner review |
