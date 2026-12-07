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
| D-006 | Google Maps Places autocomplete + Routes distance. | PENDING | 2026-12-07 | Requested; billing, keys, privacy and terms undecided. See [architecture.md](architecture.md#planned-integrations) |

## Brand and design

| ID | Decision | Status | Date | Source / notes |
|---|---|---|---|---|
| D-010 | Primary brand color `#10200F`; direction dark olive, warm beige/ivory, matte gold; premium minimal. | APPROVED | 2026-12-07 | project-requirements §5 |
| D-011 | Approved logo artwork must not be redesigned, distorted or modified. | APPROVED | 2026-12-07 | project-requirements §5 |
| D-012 | Brand assets in `public/imgs/` with owner-supplied filenames. | SUPERSEDED by D-018 | 2026-12-07 | Interim layout |
| D-018 | Corrected asset set in `public/images/brand/` and `public/images/vehicles/` (lossless WebP + traced SVG logos, branded Ford and Mercedes). Filenames match project-requirements §5. | APPROVED | 2026-12-07 | Supplied by the owner as the fix before pushing. See [architecture.md](architecture.md#assets) |
| D-013 | Secondary color tokens (olive scale, ivory, sand, stone, gold scale) sampled from the logo. | PROPOSED | 2026-12-07 | [design-system.md](design-system.md#color) |
| D-014 | UI/body font: Manrope via `next/font/google`. | PROPOSED | 2026-12-07 | Was a candidate in project-requirements §5 |
| D-015 | Display font for large headings. | PENDING | 2026-12-07 | Options in [design-system.md](design-system.md#typography); decide with the hero |
| D-016 | Icon library (Lucide / Phosphor candidates). Until decided, the few needed icons are inline SVG. | PENDING | 2026-12-07 | Adding a library needs approval |
| D-017 | Navbar design: dark olive bar, ivory/gold reversed logo, dashed "lane-marking" hover/active underline, gold CTA, numbered full-screen mobile menu. | PROPOSED | 2026-12-07 | [design-system.md](design-system.md#navbar) |

## Technical

| ID | Decision | Status | Date | Source / notes |
|---|---|---|---|---|
| D-020 | Next.js App Router, TypeScript, Tailwind CSS, ESLint, npm, `src/` and `@/*`. | APPROVED | 2026-12-07 | project-requirements §9 |
| D-021 | Git workflow: temporary branch per task, descriptive commits, delete branch after merge and pulling `main`. | APPROVED | 2026-12-07 | Owner; see CLAUDE.md |
| D-022 | Localization with Next.js built-ins (`app/[lang]` + `next/root-params` + JSON dictionaries + Proxy redirect), no i18n library. | PROPOSED | 2026-12-07 | Avoids a dependency; next-intl remains an alternative. See [architecture.md](architecture.md#localization) |
| D-023 | Locales `en`, `nl`; `/` redirects by `Accept-Language`, falling back to `nl`. | PROPOSED | 2026-12-07 | Dutch is the primary launch language |
| D-024 | Desktop navigation breakpoint `nav` = 80rem (1280px) so Dutch labels fit on one line. | PROPOSED | 2026-12-07 | Verified by screenshot at 1280px |
