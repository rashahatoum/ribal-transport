# User Flow

Statuses refer to [decision-log.md](decision-log.md).

## Primary goal
A visitor understands the offer quickly, enters transport details, reviews them and opens WhatsApp with a prefilled message. The customer sends it themselves. Ribal calculates the quote manually and replies in WhatsApp (client aims for 15–30 minutes; the public wording and conditions are PENDING confirmation).

## Landing page structure
PROPOSED (D-004), open to refinement. Section anchors are used by the navbar.

| # | Section | Anchor | Purpose | Built |
|---|---|---|---|---|
| 01 | Navbar | — | Logo, section links, EN/NL switcher, "Request a quote" CTA | Yes (PROPOSED design) |
| 02 | Hero & quote form | `#quote` | Value proposition, vehicle, multi-step form. Desktop: content + vehicle beside form. Mobile: vehicle + CTA scrolling to form below. `#quote` is on the form card. | Layout yes (D-030); form is a static placeholder |
| 03 | Services | `#services` | Five confirmed services | No |
| 04 | How it works | `#how-it-works` | Submit details → personalized quote via WhatsApp → confirm and arrange. No implied instant pricing. | No |
| 05 | Why choose us | — | Reliability, safe handling, flexibility, punctuality, personal service. No invented certifications, insurance, stats, ratings or years. | No |
| 06 | About & fleet | `#about` | Company approach; black Mercedes van, white Ford van (models/specs unconfirmed) | No |
| 07 | FAQ | `#faq` | Answers backed by confirmed company information only | No |
| 08 | Final CTA | — | Invitation to request a quote / contact | No |
| 09 | Footer | — | Branding, contact, links, KvK, privacy, legal | No |

The quote form must not be duplicated unnecessarily. CTAs scroll to `#quote`.

## Navigation flow
- `/` → redirect to `/nl` or `/en` (Accept-Language, default `nl`).
- Navbar links scroll to section anchors. On mobile the menu closes after a link is chosen.
- The language switcher goes to the other locale's home.

## Quote flow
Implementation PENDING. Fields APPROVED (D-005); validation rules and stages PENDING.
1. **Route:** pickup address (Van), delivery address (Naar). Distance shown only if calculated successfully (D-006 PENDING).
2. **Shipment details:** goods type, dimensions, approximate weight. Candidates: pickup location type, approximate size cards, custom dimensions, "unsure" option.
3. **Contact & review:** name, phone, full summary with edit/back.
4. **Handoff:** open WhatsApp with the structured message plus a reminder to attach photos. Offer a fallback (copy message / show number) if WhatsApp does not open.

Back navigation preserves entered values. A progress indicator is visible throughout.
