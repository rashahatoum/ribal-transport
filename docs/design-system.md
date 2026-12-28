# Design System

Single source of truth for tokens: `src/app/globals.css`. Decision statuses and alternatives: [decision-log.md](decision-log.md). Components use **semantic tokens only**. Raw palette values live in `:root` and are never used directly in components.

## 1. Brand identity (APPROVED, D-010, D-011)
- Brand: Ribal Transport. Market: Netherlands.
- Primary color `#10200F` (deep olive green). Identity: dark olive, warm beige, refined matte gold.
- Personality: premium, modern, reliable, professional, distinctive. The design should communicate trust, precision, safety and quality.
- The approved logo is never modified. Use the light version on light backgrounds and `ribal-logo-dark-transparent` on dark backgrounds (see [architecture.md](architecture.md#assets)).

**Signature motifs** (APPROVED by D-067). Both are taken from the logo and used sparingly, only where they have a function:
- **Lane marking:** a dashed gold line from the road markings in the "R". Used for link hover and active states. Later candidates: the quote-form progress indicator and section dividers.
- **Diagonal separator:** a slanted thin gold line from the logo's divider. Candidate for separating metadata. (Its use in the language switcher was replaced by the segmented control.)

## 2. Color
APPROVED by D-067 (D-013b). Only `#10200F` is approved. Contrast ratios below are computed (WCAG 2.x, sRGB).

### Palette primitives (`:root`)
| Primitive | Hex | Note |
|---|---|---|
| `--olive-950` | `#10200F` | APPROVED primary |
| `--olive-900` / `-850` / `-800` | `#182C17` / `#1D321C` / `#293D28` | Dark surfaces, raised, hover |
| `--olive-line` | `#343819` | Gold at ~20% on olive, as a solid divider |
| `--ivory` | `#FCFAF6` | Main light background |
| `--white-warm` | `#FFFDF9` | Input fields |
| `--beige` | `#F5EBDD` | Warm sections, sunken surfaces |
| `--sand` / `--sand-strong` | `#E8DECB` / `#CFC2A8` | Dividers, decorative borders |
| `--stone` | `#8E877A` | Input borders, disabled text |
| `--cream` | `#FBF3E9` | Text on dark (logo cream) |
| `--ink` / `--ink-muted` | `#182218` / `#5C6459` | Text on light |
| `--ink-inverse-muted` | `#BDB8A6` | Secondary text on dark |
| `--gold-400` / `-500` / `-600` | `#D2AC5E` / `#C59943` / `#B3873A` | Accent hover / base (logo gold) / active |
| `--gold-ink` | `#7A5D24` | Gold for text and lines on light |
| Status | green `#2E6B3F`/`#E6F0E4`, red `#A5352B`/`#F8E5E1` (`#E58A7E` on dark), amber `#8A5A0B`/`#F8ECD3`, blue `#2D5A78`/`#E3EDF3` | Text / soft background |

### Semantic tokens (Tailwind utilities)
| Role | Token → utility | Value | Contrast |
|---|---|---|---|
| Page background | `canvas` → `bg-canvas` | ivory | — |
| Warm section | `canvas-warm` | beige | — |
| Form surface | `surface` | white-warm | — |
| Sunken surface | `surface-sunken` | beige | — |
| Dark section | `inverse` | olive-950 | — |
| Raised / hover on dark | `inverse-raised`, `inverse-hover` | olive-850, olive-800 | — |
| Primary text | `fg` | ink | 15.7 on ivory |
| Secondary text | `fg-muted` | ink-muted | 5.9 on ivory, 5.2 on beige |
| Text on dark | `fg-inverse` | cream | 15.5 on olive |
| Secondary text on dark | `fg-inverse-muted` | `#BDB8A6` | 8.6 on olive |
| Gold text on light | `fg-accent` | gold-ink | 5.9 on ivory, 5.2 on beige |
| Gold text on dark | `fg-accent-inverse` | gold-500 | 6.5 on olive |
| Google Maps attribution | `fg-attribution` | `#5E5E5E` (fixed by Google's attribution policy; use for nothing else) | 6.4 on white-warm |
| Divider (decorative) | `line` | sand | decorative only |
| Strong divider | `line-strong` | sand-strong | — |
| Input border | `line-input` | stone | 3.4 on ivory (≥ 3:1 non-text) |
| Divider on dark | `line-inverse` | olive-line | decorative only |
| Primary button | `accent` / `accent-hover` / `accent-active`, text `on-accent` | gold 500/400/600 (500 = logo gold, APPROVED), olive | 6.5 / 7.9 / ≥ 5 |
| Disabled | `disabled`, `fg-disabled` | sand, stone | exempt (WCAG) |
| Status | `success`, `error`, `warning`, `info` (+ `-soft` backgrounds), `error-inverse` | see primitives | 5.7–7.1 on ivory |

### Rules
- **Gold is for meaning, not decoration.** Use it for the primary action, active and hover states, and small brand details. Never for large fills, gradients or body text.
- **Gold on light backgrounds** always uses `fg-accent` (`#7A5D24`). The logo gold reaches only ~2:1 on ivory.
- **Focus rings** are `--focus-ring`: dark gold on light backgrounds (5.9:1), switching to logo gold inside `scheme-inverse` (6.5:1).

### Changes from the proposed palette in the brief (2026-12-07)
| Brief | Now | Reason |
|---|---|---|
| Accent `#C9AC72` | `#C59943` (logo gold) | The CTA sits next to the logo's gold arc in the navbar. Two different golds side by side looked like a mismatch. Using the exact logo gold keeps the identity consistent. The brief value stays a fallback if a softer champagne is preferred. |
| Dark gold `#947438` | `#7A5D24` | `#947438` reaches only 4.18:1 on ivory and 3.70:1 on beige, which fails AA for text. |
| Muted text `#687065` | `#5C6459` | `#687065` fails AA on warm beige (4.35:1). |
| Sand `#E8DECB` for borders | Kept for dividers; inputs use `#8E877A` | Sand reaches 1.28:1 on ivory, too faint for an input boundary (needs 3:1). |
| Secondary `#293D28` | Kept as `inverse-hover`; added `#1D321C` for raised surfaces | `#293D28` is a strong step from the primary; a quieter raised tone avoids a patchy look. |

## 3. Typography
APPROVED by D-067 (D-014).

**Font: Manrope** (variable 200–800, `next/font/google`, self-hosted at build time, `--font-manrope`). A single family, with no second font.

| Candidate | Assessment |
|---|---|
| **Manrope** ✔ | Geometric-grotesk construction that pairs with the logo's geometric italic wordmark without imitating it. Relatively compact widths, which helps long Dutch words ("Veelgestelde vragen", "Meubeltransport") fit in navigation and buttons. Clear, open forms at small sizes and good numerals for phone numbers and KvK. Full weight range for an 800 hero. |
| Plus Jakarta Sans | Friendly and polished, but softer and rounder. It is very common in SaaS and AI-generated templates, which works against "distinctive". |
| Sora | Wide and geometric, closest to the logo's width. But wide letters make Dutch compounds long and wrap early, and its techy/crypto tone is less "trusted transport". Better as a display font than for UI. |

Distinctiveness comes from the type setting rather than a second font: tight, heavy display headings plus small uppercase eyebrows with wide tracking that echo the spaced "TRANSPORT" in the logo. A second display face (e.g. an expanded grotesk) stays an option for the hero only (D-015, PENDING).

### Scale (`text-*` utilities; each sets size, line height, tracking and weight)
| Token | Size | Line height | Tracking | Weight | Use |
|---|---|---|---|---|---|
| `display` | 40 → 72px (fluid) | 1.02 | −0.035em | 800 | Hero heading |
| `heading-xl` | 32 → 48px | 1.08 | −0.025em | 700 | Section headings |
| `heading-lg` | 24 → 32px | 1.18 | −0.02em | 700 | Sub-sections, mobile menu links |
| `heading-md` | 20px | 1.3 | −0.01em | 700 | Card / item headings |
| `heading-sm` | 17px | 1.4 | — | 600 | Small headings |
| `body-lg` | 18px | 1.65 | — | 400 | Lead paragraphs |
| `body` | 16px | 1.6 | — | 400 | Default text |
| `body-sm` | 14px | 1.55 | — | 400 | Hints, meta, errors |
| `label` | 14px | 1.4 | — | 600 | Form labels |
| `nav` | 15px | 1.4 | — | 600 | Navigation links |
| `button` | 15px | 1 | 0.005em | 700 | Buttons (via `btn`) |
| `eyebrow` | 12px | 1.3 | 0.22em | 700 | Uppercase-style labels, numbering |

Dutch-readiness: headings use `text-wrap: balance`, `hyphens: auto` (relies on `<html lang>`) and `overflow-wrap: break-word`. Paragraphs use `text-wrap: pretty`. Navigation labels never wrap (`whitespace-nowrap`), so the desktop nav only appears from 1280px.

## 4. Icons
APPROVED by D-067 (D-016).

**Library: Phosphor Icons** (`@phosphor-icons/react` 2.1.10, MIT). It is the only icon library.
- **Why:** it has transport-specific icons that others lack (`Van`, `Truck`, `Package`, `Armchair`, `Couch`, `Buildings`) and a `WhatsappLogo` brand icon, which Lucide does not provide (it excludes brand logos) and the quote handoff needs. Six weights give one consistent visual language. It has a Server-Component-safe build (`/ssr`) and `sideEffects: false`.
- **Import pattern (required):** `import { VanIcon } from "@phosphor-icons/react/dist/ssr/Van";` This is a per-icon deep import, so only used icons are bundled. The SSR build renders as static SVG in Server Components, with 0 bytes of client JavaScript (verified). Inside Client Components use `@phosphor-icons/react/dist/csr/<Name>`. Use the `XxxIcon` export names; the unsuffixed names are deprecated.
- **Weights:** `regular` for interface icons ≥ 20px; `bold` for ≤ 16px icons inside buttons (keeps the stroke visible next to bold text); `light` for large decorative illustrations (≥ 40px); `fill`/`duotone` not used by default.
- **Sizes:** 16px (`size-4`, inline in buttons), 20px (`size-5`, list/menu affordances), 24px (`size-6`, standalone UI), 32–40px (`size-8`/`size-10`, feature icons).
- **Accessibility:** Phosphor does not hide icons automatically. Decorative icons must get `aria-hidden="true"`. Icon-only controls need an accessible name on the control (`aria-label`), not on the icon.
- **Exception:** the mobile menu toggle is a custom two-line CSS glyph (ivory line + shorter gold line morphing into ×) because it animates between states. It is not a second icon set.

## 5. Layout and spacing
- **Spacing base:** Tailwind's 4px scale (`p-4` = 16px). Prefer steps 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24.
- **Gutter:** `px-gutter` = 20 → 32px (fluid).
- **Section rhythm:** `py-section` = 64 → 128px (fluid). Use it for top-level sections only.
- **Containers:** `max-w-page` = 1280px (site frame), `max-w-prose` = 672px (long text).
- **Breakpoints (mobile-first):** `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536, plus `nav` 1280 (desktop navigation, D-024).
- **Section transitions:** prefer contrast changes (canvas → canvas-warm → inverse) and generous space over decorative dividers. Where a divider is needed, use a 1px `line` or the lane-marking motif. No wave shapes or gradients.

## 6. Shape and elevation
- **Radius:** `rounded-xs` 2px (hairline details), `rounded-sm` 4px (media), `rounded-md` 8px (cards, dialogs), `rounded-control` 10px (buttons, fields, segmented controls; owner asked for softer buttons), `rounded-panel` 16px (form card, large panels), `rounded-full` (status dots and icon badges, D-042 APPROVED by D-067). No pill buttons. Nested elements use a smaller radius than their container.
- **Shadows** are olive-tinted and used rarely, with flat surfaces as the default: `shadow-sm` (subtle separation), `shadow-md` (floating elements: navbar, sticky form summary), `shadow-lg` (menus, dialogs).
- **Ledger bar** (`bar-ledger`, D-029d): solid vertical cream → beige gradient with `shadow-lg`, and a 3px gold dashed road-marking line (20px dash, 12px gap) on the bottom edge. The surface is painted on `::before` (z −1 in an isolated context) so the fixed mobile menu panel (z −2) sits beneath it. Muted text 5.20:1, ink 13.9:1. (The earlier olive `glass-inverse` was removed.)

## 7. Components

### Buttons
Classes in CSS (`@utility`), so they work on `<a>` and `<button>` without JavaScript: `btn` + a variant + a size.

| Variant | Use |
|---|---|
| `btn-primary` | One main action per view (gold, olive text). Hover lighter, active darker. |
| `btn-inverse` | Olive button with cream text and a gold arrow, for light surfaces (navbar CTA). Hover `inverse-hover`. |
| `btn-outline` | Secondary action; follows `currentColor`, so it works on light and dark. |

Sizes: `btn-sm` 40px, `btn-md` 44px, `btn-lg` 56px (mobile full-width CTAs). The disabled state is handled for `:disabled` and `[aria-disabled="true"]`. A trailing arrow uses `group` + `nudge-icon` (moves 4px on hover). Pressed buttons scale to 0.98; `btn-primary` gets a soft gold glow on hover (D-088, APPROVED).

### Page surfaces (D-029)
The page is dark olive: `<body>` carries `scheme-inverse` (cream text, gold focus ring, darker vehicle ground shadow via `--vehicle-shadow`). Light islands such as the quote form card use `scheme-light` (ivory, ink text, dark-gold focus ring) with `rounded-panel` and `shadow-lg`.

### Hero (D-030b, D-031)
Eyebrow in `fg-accent-inverse`, `heading-xl` title, `body-lg` lead in `fg-inverse-muted`, `btn-lg` CTA to `#quote`. Desktop (`lg`): text + CTA in 5 columns, the van in 7 columns reaching into the right gutter, hero at least one screen tall. Phones: van cropped after the logo's R, bleeding off the right edge, then a full-width CTA. Under the CTA: two `body-sm` assurances in `fg-inverse-muted`, each with a 16px gold check (D-089, APPROVED).

### Quote section (D-030b)
Own section after the hero, separated by a `line-inverse` hairline. Desktop: intro (eyebrow, `heading-xl`, lead; not sticky) left, form card right; stacked on smaller screens. The form card (`scheme-light`), top-aligned with the section intro (D-040): title + "Step n of 3", `StepProgress` (three segments, gold up to the current step), step heading (`heading-sm`, focus target), an error alert (`error-soft`), fields, then Back (`btn-outline`) / Next (`btn-primary`) in `btn-lg`. Address fields have a map-pin icon; with the address lookup on (D-072) the input is a combobox whose suggestion list drops over the content below (`surface`, `line` border, shadow, 44px rows with a pin, active row `surface-sunken`, right-aligned "Google Maps" attribution in the footer), and a text button "Use my location" (crosshair icon, spinner while locating) sits under the field with its status line (`fg-muted`, or `error` on failure); measurements show a unit suffix and a "Not sure" checkbox (gold-ink accent, 44px target). Last step: the primary button becomes "Send via WhatsApp" (WhatsApp icon); below `sm` the button row wraps in reverse, so a label too long to sit beside Back gets the full row above it (and may wrap onto two lines on the narrowest phones); under the buttons a `body-sm` line in `fg-muted` shows the driving distance when known (path icon, value in `fg`, "Google Maps" attribution) (D-073); after opening, a `success-soft` status with a reopen link replaces the note. Language switchers show the codes NL / ENG (D-037). Finished steps in `StepProgress` are buttons back to that step (label underlined on hover, normal focus ring; D-081, APPROVED). The gold of a segment grows from the left when its step is reached, and a new step's heading and fields slide in 20px from the side they come from (D-088, APPROVED). Under the intro on desktop, below the form on phones: a three-row list (D-080, APPROVED) with `line-inverse` hairlines, a 24px gold Phosphor icon, a `label` title in `fg-inverse` and `body-sm` text in `fg-inverse-muted`.

### Services section and IconCard (D-042, APPROVED)
Section after the quote section, same hairline divider and intro pattern (eyebrow, `heading-xl`, lead, max 42rem). `IconCard` (shared, `components/ui`): `inverse-raised` fill, `rounded-panel`, `line-inverse` ring; a 56px round badge with a gold hairline ring and a 28px gold Phosphor icon; `heading-sm` title and `body-sm` muted text. Hover: ring turns gold and the card rises 2px (no rise with reduced motion). Layout: phones 1 column (icon left of the text), tablets 2 columns with the fifth card full width, desktop 5 columns (icon above the text). Closing row: muted line + `btn-lg` CTA to `#quote`, above a hairline. With the `link` prop the whole card is a link and shows a 20px gold arrow in its top right corner that brightens and nudges on hover; the service cards use it (D-090, PROPOSED).

### FAQ slider and VanCard (D-047, APPROVED by D-067)
Scroll-snap track inside the page container showing exactly 1 / 2 / 3 vans (phone / tablet / desktop, D-050), `gap` 24px, hidden scrollbar, standing on a 2px dashed gold road line. `VanCard`: cargo box (`rounded-l-panel`, `p-6`) holding a gold `01` eyebrow, `heading-sm` question and `body-sm` answer; a 4.5rem cab on the driving side (`facing`; left in the FAQ, D-051) clipped to a sloped windscreen with a tinted window and a small gold headlight; a 4px gold stripe; two 48px wheels (olive tyre with a faint gold ring, sand rim, five spokes, gold hub). White van = `surface` + ink text; black van = `inverse-raised` + cream text, alternating. Below the track: gold counter left, two 48px round icon buttons right (`line-inverse` ring, gold ring on hover, 40% opacity when disabled). Motion as in D-047; only `transform` is animated. Above the track (D-085, APPROVED): a `label` "Go to a question" and the question picker, max 28rem wide. Control: 56px, `inverse-raised` fill, `line-inverse` ring (gold on hover and while open), gold eyebrow number, the question in `body` cream on one line, gold caret that flips. Panel: `scheme-light`, `rounded-control`, `line` ring, `shadow-lg`, same width as the control, at most 18rem (20rem from `sm`) high with its own scroll; rows of at least 44px with a gold-ink number and `body-sm` text in `fg-muted` (`fg` on hover); the current row is `surface-sunken`, semibold, with a gold-ink check. It fades and rises 4px in.

### About (D-048 APPROVED, D-049 APPROVED by D-067)
Two equal columns (stacked on phones, photo first). Photo in a `rounded-panel` frame with `shadow-lg` and a `line-inverse` ring; desktop: fills the text column's height (min 32rem), `object-cover` positioned at 62% to keep the driver, box and door; phones: full 16:9. Text: eyebrow, `heading-xl` with the second sentence in gold, four `body-lg` paragraphs, closing line in `heading-sm` cream with a 2px gold left bar.

### Why choose us (D-044, APPROVED)
Desktop: two equal columns, intro left (heading: slogan with the second half in gold on its own line, so the long Dutch word never splits from its period), values right in 2 columns. `IconCard variant="plain"`: no panel, `line-inverse` hairline on top, 48px badge beside the text. Phones: 1 column, tablets: 2.

### How it works and StepTimeline (D-043, APPROVED)
Same section intro pattern. `StepTimeline` (shared, `components/ui`): an ordered list; each step has the 56px icon badge (`inverse-raised` fill, gold hairline ring, gold icon), a gold `01`–`04` eyebrow (decorative), `heading-sm` title and `body-sm` muted text. A 2px dashed gold line (55% opacity) joins the badges: vertical on the left on phones and tablets, horizontal through the badge centers from `lg` (one column per step). `btn-lg` CTA to `#quote` below. While the list scrolls through the screen (D-086, APPROVED) a solid gold line grows over the dashes, led by a marker (10px gold dot with a soft ring on the vertical road, a 32px filled Phosphor `Van` riding the line on the horizontal one), and each badge fades to its arrived state: `accent` fill with the icon in `on-accent`. The first badge is arrived from the start.

### Footer (D-055, APPROVED by D-067)
On the olive page with a faint `inverse-raised` tint and the dashed gold road line on top. CTA band (heading-lg, gold primary + outline WhatsApp button), then four columns (1 → 2 → 4) with gold eyebrow headings and muted links, then the bottom bar. The brand column ends with the NIWO Eurovergunning mark, 56px high on a cream `canvas` plate (`radius-md`), because the mark is dark blue on light (D-092). Privacy page: one `scheme-light` article card (max-w-3xl).

### Phone quote bar (D-079, APPROVED)
Below `sm`, home page only. Fixed to the bottom edge: `inverse-raised` fill, the 2px dashed gold road line on top (60% opacity), `shadow-lg`, bottom padding that respects the safe area. Content: `btn-primary` (48px, grows, arrow) and a 48px square `btn-outline` with the WhatsApp icon. It slides down out of view (`translate`, `duration-slow`) and becomes `inert` while the hero button, the quote section or the footer is on screen.

### Not-found page (D-083, APPROVED)
Inside the normal header and footer: a block with a dashed gold left border holding a gold eyebrow "404", a `heading-xl` title, a `body-lg` line in `fg-inverse-muted`, then `btn-primary` (home) and `btn-outline` with arrow (quote), both `btn-lg`.

### Form fields
`field` for inputs, selects and textareas: 48px minimum height, warm-white fill, `line-input` border, hover darkens, focus = dark-gold border plus a soft gold ring. `aria-invalid="true"` turns the border to `error`. Labels use `text-label`; hints and errors use `text-body-sm` (`text-error` for errors), linked with `aria-describedby`. Never rely on color alone: errors always have text.

### Navbar
Implemented in `src/components/site-header/` (D-017b, D-017c) from shared components.
- **Bar:** full-width sticky `bar-ledger` (D-029d) with the content in the page container; 64px mobile, 80px desktop. Logo `ribal-logo.webp` (green + gold) at 40/48px height. CTA is the olive `btn-inverse` with a gold arrow (gold stays the hero's primary action). Links `fg-muted` → `fg` on hover; menu toggle in ink with the short gold line. The CTA sits close to the right edge so its radius nests inside the bar's.
- **Desktop (≥ `nav`):** centered `text-nav` links in `fg-inverse-muted`, `fg-inverse` with a lane underline on hover. The link of the section being read keeps that state (`aria-current="true"`, D-078, APPROVED). **Language dropdown** (`LanguageDropdown`): a quiet button with globe icon, current code and a caret that flips when open; it opens a small light `surface` panel (`rounded-control`, `shadow-lg`, `line` ring) with a "Taal / Language" eyebrow and the language names; the current one is cream with a gold check. Panel fades and rises 4px in. `ButtonLink` CTA (`btn-primary btn-md`, arrow).
- **Tablet (`sm`–`nav`):** logo, CTA, menu toggle. **Mobile (< `sm`):** logo and toggle.
- **Mobile menu:** full-height olive panel (`scheme-inverse`) behind the beige bar; `heading-lg` links numbered `01–04` in gold eyebrow type with a nudging arrow. A "Taal / Language" eyebrow above a stacked language list (`LanguageList`, same row rhythm as the links, gold check on the current one), and a full-width `btn-lg` CTA pinned at the bottom (phones only; from `sm` the CTA is already in the bar). The panel sits behind the bar.
- **Accessibility:** the language dropdown is a disclosure (`aria-expanded`/`aria-controls`, accessible name "Taal: Nederlands"), closing on Escape (focus returns), outside click, focus leaving or choosing; language entries are links with `aria-current` inside a labelled list; skip link (first Tab stop, slides in on focus), labelled `nav` landmarks, disclosure button with `aria-expanded`/`aria-controls`, Escape closes and returns focus, link click closes, scroll lock while open, panel `visibility: hidden` when closed, `hreflang`/`lang` on language links, ≥ 44px targets.

## 8. Motion
- **Durations:** `--duration-fast` 150ms (field focus), `--duration-base` 250ms (color changes), `--duration-slow` 400ms (underlines, menu, icon nudge). Use them as `duration-(--duration-base)`.
- **Easing:** `ease-out` (`cubic-bezier(0.22, 1, 0.36, 1)`) for entering and moving; `ease-standard` (`cubic-bezier(0.2, 0, 0, 1)`) for color and state changes.
- **What may move:** only `transform` and `opacity`, so nothing changes layout. The only autoplaying motion is the hero van's single silent drive-in.
- **Scroll-driven motion** (D-086, D-087, APPROVED): tied to the scroll position with CSS `animation-timeline: view()`, never to time. `reveal`: 20px rise and fade over the first 180px an element travels into the screen; `--reveal-i` delays neighbours by 36px each. Put it on wrappers, not on elements with their own transform, and not on content at the end of the page. The timeline trip runs from 22% to 62% of the list's way through the screen. Both sit inside `@supports` and `prefers-reduced-motion: no-preference`: without either, the static design shows.
- **Step change** (D-088, APPROVED): `step-enter-forward` / `step-enter-back`, 400ms `ease-out`, 20px slide with a fade.
- **Vehicle drive-in** (`VehicleDriveIn`, approved motion from `reference/drive-in-demo.html`): in the hero it runs once on page load without sound (D-026b) and replays with the horn on click/tap/Enter/Space. 2.2s, `cubic-bezier(0.33, 1, 0.68, 1)` shared by movement and wheel spin (rolling without slip); van enters from the right (110% of its width); rims visible 0–85% then fade out by 100%, spin blur 0–12% fading by 30%; subtle suspension bob and a slight forward dip on braking. Soft ground shadow (`--olive-950` at 28% on light, black at 55% on the olive page). Focus ring uses the context-aware `--focus-ring` (dark gold on light, logo gold on dark) with a 6px offset. Details: [architecture.md](architecture.md#vehicle-drive-in).
- **Reduced motion:** `prefers-reduced-motion: reduce` disables smooth scrolling and collapses all transitions and animations globally.

## 9. Accessibility standards
- WCAG 2.2 AA: text ≥ 4.5:1 (large ≥ 3:1), UI boundaries and focus indicators ≥ 3:1. Ratios above are computed.
- Visible `:focus-visible` ring everywhere (2px, 3px offset, context-aware color).
- Touch targets ≥ 44×44px. Semantic landmarks, skip link, `lang` on `<html>` and on foreign-language links.
- No meaning by color alone. Icons are decorative unless labelled.

## 10. Responsive principles
Mobile-first. Layouts must survive Dutch strings, which are often noticeably longer than English: no fixed-width text containers, no truncation of labels, and test at 360px and at the `nav` breakpoint. Fluid type and spacing (`clamp`) between 360 and 1280px avoid breakpoint jumps.
