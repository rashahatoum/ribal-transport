# Ribal Transport — Project Requirements
Version: 0.1 | Status: Working draft | 2026-12-07

## 1. Approved scope
A simple, premium, fast, mobile-first transport company landing page for the Netherlands. Convert visitors into quote requests via WhatsApp. No customer accounts, admin dashboard, automatic pricing or payment flow in the MVP. Develop English first with multilingual architecture, then add Dutch; Dutch is the primary market language at launch.

## 2. Client-provided business information
- Company: Ribal Transport.
- WhatsApp: +31 6 85 00 64 33; destination https://wa.me/31685006433.
- KvK: 42051632 (confirmed by the owner, D-053).
- Advertised coverage: national and international; private and business customers. Exact coverage and availability require confirmation.
- Client calculates quotes manually and replies within 24 hours (owner, 2026-12-22, D-070; replaces the earlier 15–30 minutes). Published on the site.
- Brand values from supplied card: reliable, punctual, safe, flexible, tailored and professional service. Do not invent supporting statistics or reviews.
- Fleet: black Mercedes van and white Ford van. Sprinter and Transit are illustrative model choices; exact models and capacities are unconfirmed.

## 3. Services (approved)
| English | Dutch |
|---|---|
| Furniture Transport | Meubeltransport |
| Goods Transport | Goederenvervoer |
| Pickup & Delivery | Ophalen & bezorgen |
| Moving Services | Verhuizingen |
| Business Transport | Zakelijk transport |

## 4. Quote experience (approved direction)
Use a multi-step form with a visible progress indicator, back navigation and preserved entered values. Required business information: pickup address (Van), delivery address (Naar), goods type (Type goederen), dimensions (Afmetingen), approximate weight (Gewicht), customer name (Naam), telephone number (Telefoonnummer). Decided 2026-12-09 (D-033–D-035, D-039): steps Details → Route → Shipment, then WhatsApp opens directly (no review step; the customer checks the message in WhatsApp); dimensions and weight required with a "Not sure" option; no size cards; manual addresses for now.

Photos are optional and sent manually inside WhatsApp, not uploaded through the website. Include a localized reminder in the prefilled WhatsApp message to attach photos if available. No photo storage or upload backend is required.

Open WhatsApp with a URL-encoded, structured message containing the entered details and available route distance. The customer must send the message in WhatsApp; do not claim delivery merely because WhatsApp opened. Provide a graceful fallback if WhatsApp cannot open. No automatic price calculation.

Address selection was built on 2026-12-22 (D-072): suggestions and "Use my location" through server-side calls, manual typing kept as the fallback. Road-distance calculation was built the same day (D-073): the distance is shown on the last step and added to the WhatsApp message; no map, driving time or price. Original requirement: Google Maps address selection and automatic road-distance calculation are requested. Proposed implementation: Places API (New) for autocomplete and Routes API for driving distance, with protected server-side credentials for server requests, restricted browser keys if needed, billing/quota controls and manual address fallback. Map display, driving-time display, provider configuration, international routing and data-use terms remain to be decided. Never fabricate distance on failure. Review GDPR and Google Maps terms before launch.

Stages and field rules: see [decision-log.md](decision-log.md) D-033–D-036, D-039. Size cards were declined (D-034).

## 5. Approved visual direction
- Full freedom to redesign identity granted by client.
- Premium minimal style: dark olive, beige and matte gold. Primary color: `#10200F`. Exact secondary colors, typography, spacing and icon library are pending.
- Approved logo: stylized R with curved road and dashed lane markings, gold arc, diagonal separator, italic RIBAL and spaced TRANSPORT. Preserve the approved artwork; no extra underline. Light and reversed dark versions plus standalone monogram are intended.
- Professional consistent icons; no emoji-style decorative icons. Lucide and Phosphor are candidates, not approved choices. Manrope is a font candidate only.
- Existing asset filenames: `ribal-logo.webp`, `ribal-logo-dark.webp`, `mercedes-sprinter-black.webp`, `ford-transit-white.webp`. Vehicle renders are illustrative and currently unbranded; inspect actual files before use. Final branded assets remain pending.

## 6. Hero and vehicle interaction (approved behavior)
Desktop: realistic vehicle visual beside quote form. Mobile: vehicle with CTA scrolling to form below. On page load the vehicle drives in once without sound (owner change 2026-12-07, D-026b; replaces "initial load shows a static image"). On click/tap, replay a short driving entrance and play a horn once on arrival, subject to browser audio restrictions. No overlapping replays. Preserve accessibility, keyboard interaction, reduced-motion preferences and layout stability.

Proposed lightweight implementation: optimized transparent WebP, next/image, CSS transform/keyframes, a small client component, short audio loaded on interaction, no video, GIF, WebGL or animation dependency. Wheel rotation is optional only if suitable layers exist. Audio failures must not break interaction. Exact timing and assets remain pending.

## 7. UX benchmark
Client supplied PickThisUp.nl screenshots as a functional reference, not a visual template. Useful ideas: early quote entry, pickup situation and approximate size choices. Competitor sizes (cm/kg): S 50×40×30/20; M 125×60×50/50; L 175×80×60/100; XL 250×125×125/250; XXL 420×180×180/1250. These are reference values only, not Ribal capacity limits. Confirm actual vehicle payload and dimensions before defining categories.

## 8. Proposed landing page structure — pending approval
Header, hero with quote entry, services, why choose us, how it works, about, FAQ, footer/contact and privacy links. Exact order, copy and placement of the mobile form remain pending. Do not duplicate the quote form unnecessarily.

## 9. Technical foundation
Next.js App Router, TypeScript, Tailwind CSS, ESLint, npm and src directory. Server Components by default, minimal client boundaries, centralized design tokens, localized content, mobile-first layout. Candidate libraries: next-intl, React Hook Form and Zod; not approved for installation yet. No standalone backend or database assumed; server route handlers may be needed for Maps. Decide integration and privacy requirements before implementation.

## 10. Pending decisions and acceptance gates
- Final palette, font, icon library, design tokens and logo/vehicle asset verification.
- Final landing sections, English copy, Dutch translations and SEO metadata.
- Form stages, validation, size categories, review and WhatsApp message template.
- Maps billing, API keys, route behavior, privacy notice and provider terms.
- Animation details, audio asset rights and accessibility behavior.
- Verify business details, service coverage, response-time conditions and vehicle capacity.
- Test mobile/desktop, keyboard navigation, reduced motion, locale switching, form state, route failure and WhatsApp handoff before launch.

## 11. Current phase
The site is built and live; the current state is in [progress.md](progress.md). No feature implementation is authorized by this document alone. Decisions made since this draft are in [decision-log.md](decision-log.md).
