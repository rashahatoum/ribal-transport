# User Flow

Statuses refer to [decision-log.md](decision-log.md).

## Primary goal
A visitor understands the offer quickly, enters transport details, reviews them and opens WhatsApp with a prefilled message. The customer sends it themselves. Ribal calculates the quote manually and replies in WhatsApp within 24 hours (owner, 2026-12-22, D-070).

## Landing page structure
APPROVED by D-067 (D-004), open to refinement. Section anchors are used by the navbar.

| # | Section | Anchor | Purpose | Built |
|---|---|---|---|---|
| 01 | Navbar | — | Logo, section links, EN/NL switcher, "Request a quote" CTA | Yes (design APPROVED by D-067) |
| 02 | Hero | — | Value proposition, CTA to `#quote`, large drive-in van (D-030b). | Yes |
| 02b | Quote | `#quote` | Intro + multi-step form, directly after the hero (owner change, D-030b). | Yes (D-039) |
| 03 | Services | `#services` | Five confirmed services as icon cards + CTA to `#quote` (D-041, D-042) | Yes |
| 04 | How it works | `#how-it-works` | Four steps: request → send via WhatsApp (with photos) → personal quote → confirm date and transport (D-043). No implied instant pricing. | Yes |
| 05 | Why choose us | — | Reliability, safe handling, flexibility, punctuality, personal service. No invented certifications, insurance, stats, ratings or years. Card slogan + six values (D-044). | Yes |
| 06 | About us | `#about` | Owner's photo + owner's About text (D-048) | Yes |
| 07 | FAQ | `#faq` | Fourteen answers backed by confirmed company information only (D-070); slider of van-shaped cards (D-046, D-047) | Yes |
| 08 | Final CTA | — | CTA band at the top of the footer: request a quote / WhatsApp (D-055) | Yes |
| 09 | Footer | — | Logo + slogan, site links, services, WhatsApp/phone (card number), email (D-071), address and registered name (D-074), KvK, VAT number (D-076), privacy and terms links, ENG/NL (D-054, D-055); privacy policy at `/[lang]/privacy` (D-068) and terms and conditions at `/[lang]/terms` (D-069) | Yes |

The quote form must not be duplicated unnecessarily. CTAs scroll to `#quote`.

## Navigation flow
- `/` → redirect to `/nl` or `/en` (Accept-Language, default `nl`).
- Navbar links scroll to section anchors. On mobile the menu closes after a link is chosen.
- The language switcher opens the same page in the other language (D-077).
- Desktop: the navbar marks the section being read (D-078).
- Phones, home page: a bottom bar with "Request a quote" and WhatsApp appears once the hero button has scrolled away, and hides at the quote section and at the footer (D-079).
- An unknown address below `/nl` or `/en` shows a not-found page in that language with links to the home page and the quote form (D-083).
- FAQ: besides the arrows and swiping, a question picker above the slider jumps straight to any question (D-082, D-085).
- A service card leads to the quote form and preselects its goods type; the customer can still change it on the shipment step (D-090).

## Quote flow
Implemented (D-033–D-036, D-039) in `components/quote-form/quote-form.tsx`. Three steps; no review step.
1. **Details:** name, phone (8–15 digits, optional country code).
2. **Route:** pickup and delivery address, one line each. The customer can type freely (D-035), pick a Google Maps suggestion that appears from three characters, or press "Use my location" to fill in the address of where they are (browser permission prompt; the result stays editable) (D-072). Suggestions and the location button are present only when the Maps key is configured. When this step is completed the driving distance between the two addresses is requested in the background (D-073).
3. **Shipment:** goods type (required), description (optional), dimensions L × W × H in cm and total weight in kg; each required unless "Not sure" is ticked (D-033).
4. **Handoff:** on step 3 the button "Send via WhatsApp" validates and opens `wa.me/<business number>` with the structured, localized message (ends with a note that photos follow in the chat). If the driving distance is known it is shown under the buttons and included in the message after the addresses, marked "about … km (Google Maps)"; otherwise it is left out (D-073). An address that does not name its town gets no distance (D-075). The customer checks and sends it in WhatsApp. The page then says WhatsApp *should* be open (never "sent") with an "Open WhatsApp again" link (also the fallback if a pop-up was blocked).

"Next" validates the current step; errors are listed in an alert, shown under each field, and focus moves to the first invalid field. Moving between steps focuses the step heading. Back keeps all values. A finished step in the progress indicator is also a button back to that step (D-081). Values exist only in memory and are lost on reload (no storage).
