# Progress

Latest checkpoint first. Each entry: what was done, files, validation, open items, next action.

## Current phase
**The site is live at `https://ribaltransport.nl`**: a Hostinger Node.js app that builds from GitHub `main` (D-061, D-063–D-066), so a push to `main` can redeploy it. All landing sections, the footer, SEO metadata and the quote form with WhatsApp handoff are built; the history is in the entries below.

Work of 2026-12-22, on two stacked local branches until the owner approves the push and merge (check `git log main` to see whether it has landed): `fix/business-whatsapp-number` (form → business number, D-038 closed) and `feat/legal-pages-and-faq` (terms and conditions D-069, privacy policy D-068, five new FAQ answers D-070, delegated approvals D-067) and `feat/contact-email` (D-071). The owner approved pushing everything on 2026-12-22.

Address suggestions and "Use my location" (D-072) are live since 2026-12-22 (`main` `c5c839e`): the owner added `GOOGLE_MAPS_API_KEY` in Hostinger, enabled billing and a budget alert in Google Cloud, and both lookups were confirmed against the real Google APIs on the live site.

Driving distance (D-073) is live since 2026-12-22 (`main` `46c0114`) and confirmed against the real Routes API.

The UX passes of 2026-12-22 (D-077–D-090) are live since 2026-12-22 (`main` `dd6cb9f`), together with the VAT number (D-076): the owner redeployed and confirmed "all works"; the checks were repeated on the live site (entry below).

Open: a lawyer's review of both legal texts; copyright year constant in `site-footer.tsx` (2026 → 2027 in January); Google Search Console; Safari/Firefox and screen-reader testing; van models; horn file.

---

## 2026-12-29 — NIWO Eurovergunning mark in the footer
Branch `feat/footer-niwo`, stacked on `feat/business-card` (neither pushed yet; check `git log main`).

**Owner:** "i don't want you to add it the card i need it in the website in the footer"; earlier: "it is importent".

**Done (D-092):** `site-footer.tsx` shows the mark in the brand column under the coverage line, on a cream plate; alt text `footer.licenceAlt` in both message files; asset `public/images/certifications/niwo-eurovergunning.webp` (441 × 246, made from the owner's 244 × 136 px image: cropped, upsampled 3×, background made transparent). The owner's `print/business-card/niso.png` stays untracked.

**Validation (executed):** typecheck, lint and build pass. Local production build in headless Chrome: the mark loads and shows at 100 × 56 px on a 128 × 76 plate at 1440, 1024 (privacy page), 768 (EN), 390 and 320; alt is Dutch on `/nl` and English on `/en`; no horizontal overflow at any of those widths; footer screenshots at 1440 and 390 looked at by eye.

**Limitations:** the source image is small and soft, so on high-density screens the word "Eurovergunning" is slightly blurred; NIWO's official file (SVG) would fix that. Permission to display NIWO's logo was not confirmed (see D-092).

**Not validated:** Safari, Firefox, real phones; the live site (needs push, merge and Redeploy).

**Next:** owner approves the push of both branches; Redeploy in Hostinger; check the footer on the live site.

---

## 2026-12-22 — Business card for print
Branch `feat/business-card`, from `main` `e88624d`. Nothing in `src/` changes.

**Owner:** "i need to print cards for the company"; answers: new design in the site's identity, two sides, company only, QR code to WhatsApp, size 85 × 55 mm.

**Done (D-091):** `print/business-card/card.html` (inlined vector logos, Phosphor icons and QR code; Manrope from `fonts/`; `van-side.png` = the owner's side-view van, cropped to the van), `ribal-visitekaartje-85x55.pdf` (two pages: front, back; 91 × 61 mm = card + 3 mm bleed on every edge), `preview-front.png`, `preview-back.png` (cut at the card edge).

**How it was made:** the HTML was generated once with a script outside the repo (QR from the npm package `qrcode`, error correction M; icons rendered from the project's Phosphor package), then printed to PDF with headless Chrome. To change text, edit `card.html` and print it from Chrome (no margins, background graphics on); a new phone number needs a new QR code.

**Validation (executed):** PDF has 2 pages of 91.02 × 61.04 mm, the three Manrope weights are embedded as ordinary TrueType fonts (fixed-weight files from `@fontsource/manrope`; the site's variable font made Chrome write Type 3 fonts, which some printers' checks reject); logo, icons and QR are vector and the only raster image is the van (1795 × 843 px, about 1750 dpi at its printed width of 26 mm); every text and the QR sit at least 5 mm inside the cut edge (measured); no overlapping elements on either side; the QR decoded from the rendered back reads `https://wa.me/31685006433`. Both previews were looked at by eye.

**Owner after the first preview:** asked for the truck on the road line at the bottom right of the front, then supplied two side-view ("2D") images of the white van with the logo. Both are clean cut-outs of nearly the same drawing; the first (`White Ford Transit Side Elevation-1.png`, 1836 × 857) was used because it is the larger one. `van-side.png` is that image cropped to the van, with 24 stray pixels left by the background removal dropped. The owner's two originals stay in the folder, untracked.

**Owner after seeing the back:** asked to list the five services. They replace the tagline, in Dutch as on the site (the owner typed the English names; the card is Dutch), first as a quiet five-line list at the top right. The owner then asked for icons or an "our services" heading to make it clearer: the back was rearranged, with the heading "Onze diensten" and the five services with the site's icons at the top left in two columns, a hairline above the contact details, and the logo, smaller, moved above the QR code.

**Not validated:** a printed proof (colour after CMYK conversion, legibility of the 5 pt lines, QR scan from paper with a phone); the printer's own file check.

**2026-12-29:** the owner supplied the NIWO Eurovergunning mark (`niso.png`, in the card folder). It was first put on the back of the card (`d4e708d`); the owner then said it belongs in the website footer, not on the card, so that commit was reverted (`2727429`) and the card is exactly as before. See the entry of 2026-12-29.

**Next:** owner reviews the previews; then order a proof or a small run.

---

## 2026-12-22 — UX passes confirmed on the live site
Branch `docs/ux-live-check`, from `main` `dd6cb9f`. Docs only.

**Owner after the redeploy:** "all works". D-085–D-090 marked APPROVED.

**Live checks (executed against `https://ribaltransport.nl`, headless Chrome, 1440 and 390px):**
- The home page carries the new build and the VAT number; an unknown path answers 404.
- Hero assurances, linked service cards with their goods types, the timeline trip (same progress values as locally), the scroll reveal, the question picker (keyboard: open, End, Home, arrows, Enter on 09, Escape; outside click; follows the Next arrow), the step slide and the progress fill all behave as in the local build. With reduced motion emulated the static design shows.
- No horizontal overflow at 320 / 360 / 390 / 768 / 1024 / 1280 / 1440.
- Full form pass with the real Google key in NL (390px) and EN (1440px): a real suggestion is offered and chosen, the distance line reads about 80 km for Damrak 1, Amsterdam → Coolsingel 40, Rotterdam, and the WhatsApp message contains it.

**Observed, not caused by the app:** the very first request of a fresh headless browser got a 403 with an empty body from Hostinger's CDN (`server: hcdn`, no Next.js headers) and the page then loaded normally on the automatic retry; plain requests and later visits get 200. It looks like the host's bot check. If real visitors or Google ever report a 403, look at the CDN/security settings in hPanel, not at the code.

**Not validated:** Safari, Firefox, real phones, a screen reader.

**Open:** the no-JavaScript form fallback (GET with name and phone in the address bar) noted in the entry below; per-API quotas in Google Cloud; legal review; Search Console; copyright year in January.

---

## 2026-12-22 — Second pass: UI and animation inside the identity
Branch `feat/ux-improvements` (continues the entry below).

**Owner after the local preview:** "okay good changes now change the UI and the dropdown in the FAQ is not like the webstie desgin it is defualt looking so now improve the UI the animation and everything you can". D-077–D-084 marked APPROVED (the native select of D-082 is replaced by D-085).

**Done (all PROPOSED):**
- D-085: FAQ question picker in the site's look (`QuestionPicker`) instead of the native select.
- D-086: "How it works" road fills with gold behind a van (desktop) or dot (phones) while scrolling; badges light up on arrival.
- D-087: CSS scroll reveal for section intros, service cards, values, About.
- D-088: form steps slide in, progress fill animates, buttons react to press, gold glow on the primary button.
- D-089: two assurances under the hero button.
- D-090: service cards link to the quote form and preselect the goods type.

**Files:** new `components/faq-section/question-picker.tsx`, `components/ui/step-timeline.module.css`; changed `globals.css`, `ui/step-timeline.tsx`, `ui/step-progress.tsx`, `ui/icon-card.tsx`, `quote-form.tsx`, `hero.tsx`, `faq-slider.tsx`, `faq-section.tsx`, `services-section.tsx`, `how-it-works-section.tsx`, `why-us-section.tsx`, `about-section.tsx`, `config/services.ts`, `en.json`, `nl.json`. No new dependency.

**Validation (executed, local production build, headless Chrome at 1440 and 390px):** typecheck, lint and build passed, with and without a Maps key.
- Picker: no native select left; ArrowDown opens it with focus on the current entry; End, Home and arrows move; Enter on 09 closes it, returns focus to the control and rolls the slider to that question; the control follows the Next arrow; Escape and an outside click close it. First version left focus on the control (the panel was still hidden when focus was moved); fixed by showing the panel at once on opening.
- Timeline: `--trip` runs 0 → 1 while the list climbs from about 70% to 30% of the screen (desktop) and badges 2–4 light up in order; first badge lit from the start. With reduced motion emulated, none of the extra layers render.
- Reveal: service cards are at opacity 0 just before entering and 1 once in view; with reduced motion emulated they are at 1 from the start.
- Form: following the "Verhuizingen" card lands on `#quote` and the shipment step shows "Verhuizing" selected; forward and back apply the matching slide class; progress fill scales are 1 / 1 / 0 on step 2.
- No horizontal overflow at 320 / 360 / 390 / 768 / 1024 / 1280 / 1440; no script errors.
- Regression with canned Google answers: suggestions, "Use my location", denied location, distance line, WhatsApp message and retry still pass; the first-pass checks (404, language links, navbar marker, quote bar, step buttons) still pass.
- Screenshots of the hero, services, timeline (both layouts, plus an enlargement of the van), picker (open, both widths) and a step mid-slide were looked at by eye.

**Not validated:** Safari and Firefox (scroll-driven animations need a recent Safari; Firefox shows the static design unless it supports them), real phones, a screen reader, the feel of the motion on a slow device, the live site (not deployed). On phones the open picker panel can reach under the bottom quote bar.

**Known and left as is:** without JavaScript the quote form submits by GET and puts name and phone in the address bar (found during the local preview; older than these passes; offered to the owner, no answer yet).

**Owner, after the second pass:** "push everything". Pushed and merged into `main`.

**Next:** owner presses Redeploy on Hostinger; then repeat the checks on the live site (with the real Maps key) and on real phones.

---

## 2026-12-22 — UX pass without touching the visual identity
Branch `feat/ux-improvements`, from `main` `572c61c`.

**Owner:** "make improve to the UX UI but the main thing do not change the visual identity".

**Method:** the live site was reviewed section by section at 1440 and 390 px. Chosen: changes to how the page is used, none to how it looks (colors, type, logo, van, section order and the hero are untouched). All eight are PROPOSED.

**Done:**
- D-077: language switchers keep the current page (`LocaleLink`); dropdown panel class typo fixed.
- D-078: desktop navbar marks the section being read (`NavLinks`).
- D-079: phone-only bottom quote bar on the home page (`QuoteBar`, `QuoteBarShell`).
- D-080: three-line "what to expect" list beside the form (below it on phones).
- D-081: finished steps in `StepProgress` are buttons back to that step.
- D-082: "Go to a question" select above the FAQ slider.
- D-083: localized not-found page (`[lang]/not-found.tsx`, `[lang]/[...rest]/page.tsx`).
- D-084: shorter address placeholder, which no longer gets cut off on phones.

**Files:** new `components/language-switcher/locale-link.tsx`, `components/site-header/nav-links.tsx`, `components/quote-bar/`, `app/[lang]/not-found.tsx`, `app/[lang]/[...rest]/page.tsx`; changed `app/[lang]/page.tsx`, `hero.tsx`, `quote-section.tsx`, `quote-form.tsx`, `ui/step-progress.tsx`, `faq-section.tsx`, `faq-slider.tsx`, `language-dropdown.tsx`, `language-list.tsx`, `site-header.tsx`, `site-footer.tsx`, `en.json`, `nl.json`. No new dependency.

**Validation (executed, local production build, headless Chrome):** typecheck, lint and build passed, with and without a Maps key (22 static pages; home, privacy and terms are still static).
- Language: on `/nl/terms` all three switchers point to `/en/terms`; dropdown panel 144px wide.
- Navbar: no marker at the top, in the quote section or at the page end; the right link is marked in Services, How it works, About and FAQ.
- Quote bar at 390px: hidden at the top, at `#quote` and at the footer; shown at `#services` and `#faq`; tapping it goes to `#quote` and it hides; not rendered at 768px or on the privacy page. First version stayed hidden at `#services` (the tail of the quote section under the sticky navbar counted as visible); fixed with the observer's top margin.
- Quote section at 1440px: list directly under the intro, form card on the right; at 390px the order is intro, form, list.
- Steps: no buttons on step 1; on step 2 the first step is a button "Terug naar stap: Gegevens" that returns to step 1 with name and phone kept and focus on the heading.
- FAQ: 14 options; choosing 09 rolls to that question and the select follows the Next arrow, at 390 and 1440px.
- Not found: `/nl/x` and `/en/x` answer 404 with `noindex` and show the page in the right language with header and footer; `/xx/yy` still redirects to `/nl/xx/yy`; `/api/nope` is still a plain 404.
- No horizontal overflow at 320 / 390 / 768 / 1280 / 1440 on home and terms; no script errors.
- Regression: the earlier form tests (suggestions, "Use my location", denied location, distance line, WhatsApp message, retry) pass against this build with canned Google answers at 320–1440px.
- Screenshots of the quote section, bar, FAQ, steps, navbar marker and not-found page were looked at by eye.

**Not validated:** real phones (iPhone Safari, Android), Firefox, a screen reader, the look of the native select's open list on each platform, and the live site (not deployed). The not-found page stays empty without JavaScript (D-083). The new Dutch strings are translations the owner has not seen.

**Next:** owner looks at the changes and approves or rejects each; then push, merge, redeploy and repeat the checks on the live site.

---

## 2026-12-22 — VAT number; address and no-town rule confirmed live
Branch `feat/vat-number`, from `main` `a18353f`.

**Live check after the owner redeployed `a18353f`:** the registered name and address are on the home, privacy and terms pages in both languages, no unfilled placeholder. Distance: Google accepts the request with the `type` fields; full addresses (80 km), "Damrak 1 Amsterdam" without a comma, the business address written as "Hertogshoef 218, 4941KJ" (55 km), "Utrecht" → "Eindhoven" (93 km) and "Rotterdam, Nederland" → "Breda" (51 km) get a distance; "Dorpsstraat 12", "Dorpsstraat 12, Nederland", "Dorpsstraat", "Dorpsstraat 12 boven" and "Nederland" get none. D-075 works as intended.

**Owner:** "btw : NL869484916B0". Asked whether a digit is missing (Dutch VAT ids end in B + two digits); the owner confirmed it is to be published as written.

**Done (D-076):** `company.vat`; footer copyright line (`footer.vatLabel`, EN + NL); `{vat}` in section 1 of the privacy policy and the terms; JSON-LD `vatID`.

**Validation (executed, local production build):** typecheck, lint, build passed; all six pages contain the number and no unfilled `{vat}`; sentences read back from the HTML in both languages; footer line measured at 320 / 390 / 768 / 1440: inside the viewport, no horizontal overflow, no exceptions. Not validated: the number itself (not checked against VIES).

**Next:** push, redeploy, confirm on the live pages.

---

## 2026-12-22 — Business address; no distance without a town
Branch `feat/business-address-and-distance-guard`, from `main` `37f4157`.

**Owner:** the company is "Ribal Transport NL V.O.F., Hertogshoef 218, 4941KJ Raamsdonksveer"; for the distance, "if there is no city name do not calculate so we do not face wrong data".

**Done**
- D-074: `company.legalName` and `company.address` in `config/contact.ts`; footer contact column shows the address and the copyright line the registered name; section 1 of the privacy policy and the terms name the registered name and address (`{legalName}`, `{address}`); JSON-LD has `legalName` and a `PostalAddress`; `footer.addressLabel` (EN + NL).
- D-075: `namesTown()` and `isLocated()` in `lib/address-lookup.ts`; the Routes request also asks for each address's `type`; `drivingDistance()` returns no distance unless both addresses are located.

**Validation (executed)**
- `npm run typecheck`, `npm run lint`, `npm run build` passed.
- `namesTown` / `isLocated`: 37 hand-written cases pass (13 addresses that name their town, 14 that do not, 10 combinations with Google's type and partial-match flag). One case failed at first and was fixed: "Plein 1945 nr 7" was read as containing the postcode "1945 nr".
- Local production build, both languages: home, privacy and terms contain the registered name and the address, no unfilled `{…}` placeholder; JSON-LD contains `legalName` and the `PostalAddress`; privacy and terms sentences read back from the HTML.
- Footer measured in Chrome at 320, 390, 768 and 1440: address on two lines inside the viewport, copyright line with the registered name inside the viewport at 320, no horizontal overflow, no exceptions. The footer screenshots did not capture the footer itself, so its look was not inspected by eye.

**Not validated**
- The new field-mask paths `geocodingResults.*.type` against the real Routes API (no key locally). If Google rejects them every distance request fails and the form shows no distance: check the live endpoint right after deployment.
- Which `type` values Google really returns for a town typed alone; the list in `areaTypes` follows the Geocoding type names.

**Next:** push, redeploy, repeat the live distance checks ("Dorpsstraat 12" must give no distance; "Utrecht" → "Eindhoven" and full addresses must still give one). VAT number still to come from the owner.

---

## 2026-12-22 — Driving distance live; uncertain addresses
Branch `fix/distance-uncertain-address`, from `main` `46c0114`.

**Live check after the owner enabled Routes API on the same key and redeployed `46c0114`**
- `/api/address/distance` with real answers, each in 0.1–0.35 s: Damrak 1 Amsterdam → Coolsingel 40 Rotterdam 80.4 km; within Amsterdam 4.1 km; Groningen → Maastricht 337 km; full addresses with postcode Amsterdam → Eindhoven 129 km; Rotterdam → Antwerp 101 km; a nonsense address and twice the same address `null`.
- Full form pass in Chrome on the live site, `/nl` at 390 and `/en` at 1440, no canned answers: a real suggestion chosen with the keyboard, the line "Afstand over de weg: ongeveer 80 km" / "Driving distance: about 80 km" with the attribution, the WhatsApp message with "Afstand over de weg: ongeveer 80 km (Google Maps)" / "Distance by road: about 80 km (Google Maps)" after the addresses, no horizontal overflow, no exceptions. The last-step overflow fix is confirmed live.

**Problem found:** "Dorpsstraat 12" without a town → Coolsingel 40 Rotterdam returned 655 km: Google placed the incomplete address somewhere far away and still gave a route.

**Done:** the Routes request now also asks for `geocodingResults.origin.partialMatch` and `geocodingResults.destination.partialMatch`, and `drivingDistance()` returns no distance when Google reports a partial match for either address.

**Validation:** typecheck, lint, build passed; with a placeholder key the endpoint still answers 502 and logs only the status. **Not validated:** the two new field-mask paths come from the reference's field list and could not be run locally (no real key). If Google rejects them, every distance request fails and the form shows no distance, so the live endpoint must be checked right after deployment and the commit reverted if needed. It is also unknown whether Google marks the "Dorpsstraat 12" case as a partial match at all; if not, the 655 km stays and the remaining protection is the word "about" and the owner reading both addresses.

**Confirmed on the live site after the owner redeployed `ff6a3a8`:** Google accepts the extended field mask; complete addresses, city names only (Utrecht → Eindhoven 93 km), a street without a house number and a misspelt but recognisable address ("Coolsingle 40 Roterdam") still get a distance. No distance any more for: a house number that does not exist ("Damrak 99999, Amsterdam"), a street in the wrong city ("Damrak 1, Maastricht"), a made-up street, and an address with delivery notes typed into it ("Damrak 1 achterom blauwe deur bij de bakker, Amsterdam").

**Still wrong, known limitation:** "Dorpsstraat 12" without a town still returns 655 km, and "Dorpsstraat 12, Nederland" returns 85 km: Google treats these as exact matches for one of the many streets with that name. Nothing in the answer marks them as uncertain. Remaining protection: suggestions carry the town, the value says "about", and the owner sees both addresses in the message. A stricter fix would be to geocode both addresses first (two extra paid calls per request) or to require a town in the address; neither is built.

**Next:** closed by the owner's rule of the same day (D-075): no town name, no distance.

---

## 2026-12-22 — Driving distance; last-step buttons on narrow phones
Branch `feat/route-distance`, from `main` `30ccf25`.

**Owner:** "add the distance".

**Done (D-073)**
- `drivingDistance()` in `lib/address-lookup.ts` (Routes API); Route Handler `app/api/address/distance`; `distance` limits in `lib/address-api.ts`.
- `QuoteForm`: requests the distance when the route step is completed, shows it under the buttons on the last step, passes it to `buildQuoteMessage`; `formatKilometers()` and the optional distance line in `lib/quote-request.ts`. `postJson` and `GoogleMapsAttribution` are now exported from `address-field.tsx` and reused.
- Messages `quoteForm.distance`, `quoteForm.message.distance` (EN + NL); privacy policy sentence about the distance calculation.
- **Bug found while testing, already on the live site:** on the last step the row with Back and "Versturen via WhatsApp" was 415 px wide inside a 301 px card at a 390 px viewport, so the page scrolled sideways (confirmed on ribaltransport.nl before the fix). The row now wraps in reverse below `sm` and the primary button may shrink and wrap its text.

**Validation (executed, local production builds)**
- `npm run typecheck`, `npm run lint`, `npm run build` passed (19 static pages; three dynamic address routes). The placeholder key does not appear in `.next`.
- Endpoint with a placeholder key: 403 without origin headers or cross-site; 400 for a missing, too short, too long or non-string address; 502 because Google rejects the key; `GET` 405; 10 of 14 burst requests from one IP served, 4 answered 429; the log held only `address distance: Routes failed with status 400`, no address or key. Without a key: 503.
- Browser (Chrome, device emulation 320 / 360 / 390 / 768 / 1440, endpoints replaced by canned answers): no request before Next; one request with the cleaned addresses; line "Afstand over de weg: ongeveer 57 km" with the attribution in `rgb(94, 94, 94)`, weight 400; no second request for unchanged addresses; after an edit a new request and "7,4 km"; the WhatsApp message carries "Afstand over de weg: ongeveer 7,4 km (Google Maps)" after the "Naar" line and the reopen link carries it too; sending before a slow answer arrives gives a message without a distance and the line appears afterwards; no route and a server failure give no line and no distance in the message; the same addresses are retried after a failure; no exceptions.
- Layout: no horizontal overflow at any of the five widths on the route and last steps (before the fix 459 px at 390). Below `sm` the send button sits on its own row above Back, 56 px high; from 768 both share one row.
- `formatKilometers`: 40 m → "0,1", 7,420 m → "7,4" (nl) / "7.4" (en), 57,300 m → "57", 1,234,567 m → "1.235" (nl).
- Build without a key: no distance request, no line, no distance in the message.

**Not validated**
- The real Routes API: the request and response shapes follow the official documentation but have not run against Google (Routes API was not enabled on the key). In particular it is not known what Google answers for an address text it cannot place (an empty result or an error); both end as "no distance".
- How well free-typed, incomplete addresses are placed by Google, and therefore how often the distance is wrong.
- The price per 1,000 requests beyond the free monthly allowance (10,000 for the Essentials tier per Google's billing page) was not looked up.
- Real phones, Safari, Firefox, screen reader.

**Owner action needed:** enable Routes API in Google Cloud and add it to the key's API restrictions.

**Next:** after deployment, test real routes on the live site (short, long, unknown address, both languages).

---

## 2026-12-22 — Location lookup: live recheck, PO boxes skipped
Branch `fix/location-skip-po-box`, from `main` `2256e4b`.

**Live recheck after the owner redeployed `2256e4b`:** the Veluwe point now returns a street name ("Lijkweg, 6731 AV Hoenderloo") instead of a plus code; Amsterdam, Rotterdam, Utrecht and Eindhoven return street addresses; open sea returns `null`; suggestions work. The eleventh lookup within a minute from one IP was answered 429, so the per-visitor limit works on Hostinger. The owner created a budget alert in Google Cloud.

**Still wrong:** the Groningen point still returned "Postbus 1347, 9701 BH Groningen" (same text in English), so Google files that PO box under one of the address types. Points about 100 m away return normal addresses.

**Done:** `pickAddress()` skips results typed `post_box` or whose address starts with "Postbus", "PO Box" / "P.O. Box" or "Postfach", and takes the next real address.

**Validation (executed):** nine hand-written result lists pass, including the Groningen text filed as a street address and a street named "Postbuslaan"; typecheck, lint, build passed. **Confirmed on the live site after the owner redeployed `c5c839e`:** the Groningen point returns "Oude Ebbingestraat 18b, 9712 HJ Groningen" in both languages; Veluwe, Amsterdam, Rotterdam and open sea unchanged; suggestions and all pages respond.

**Still not tested:** the site-wide daily cap; iOS Safari, Firefox and a screen reader; whether quotas (not only a budget alert) are set on the Google key.

**Next:** decide on driving distance (D-006).

---

## 2026-12-22 — Address lookup live: suggestions work, location lookup refused by Google
Branch `fix/address-lookup-diagnostics`, from `main` `0328f83`.

**Live check (ribaltransport.nl, after the owner added the key, redeployed and set the key's application restriction to "None"):** `/api/address/suggest` returns real Google suggestions (200, e.g. "Damrak 1, Amsterdam"), so the Places response parsing is now confirmed against the live API. `/api/address/reverse` returns 502 for valid coordinates: Google refuses the Geocoding request. Earlier, with the "Websites" restriction on the key, both endpoints returned 502.

**Cause (found by the owner):** the Google Cloud project had no billing account. After the owner added one, `/api/address/reverse` returns real addresses on the live site (200; Amsterdam Centraal and Coolsingel 40 Rotterdam checked, open sea returns `null`). The owner confirmed "Use my location" works.

**Second finding on the live site:** the lookup took the first result of any accepted type, and Google can list a business before the street address: a point in the centre of Groningen came back as "Postbus 1347, 9701 BH Groningen" (a PO box) and a forest on the Veluwe as a plus code. Fixed: `pickAddress()` now takes a street address, premise or sub-premise wherever it is in the list, then a street name, and never a business or landmark; with none of those the answer is empty and the customer types the address.

**Done:** when Google refuses the key (Geocoding `REQUEST_DENIED` / `OVER_QUERY_LIMIT`, Places 403 / 429) its explanation is now appended to the logged error (`lib/address-lookup.ts`). Those messages describe the key and project; input, coordinates and the key are still never logged.

**Validation (executed, local production build with a placeholder key):** `pickAddress()` checked with six hand-written result lists (PO box before street address, premise after route, street name only, landmark only, empty list, result without text): all as expected. These lists are modelled on Google's format, not recorded from it, so the Groningen and Veluwe points must be rechecked on the live site after deployment. Typecheck, lint, build passed; log line `address reverse: Geocoding failed with status REQUEST_DENIED: The provided API key is invalid.`; no address, coordinates or key in the log. Places answers an invalid key with 400, which is deliberately not expanded (a 400 can also be about the request).

**Next:** push and redeploy; recheck the Groningen and Veluwe points on the live site; set quotas and a budget alert on the Google project now that billing is on.

---

## 2026-12-22 — Address suggestions and "Use my location"
Branch `feat/address-lookup`, from `main` `3ad0e27`.

**Owner:** add the autocomplete for the map, and let the customer use "use my location" to add their location. The owner listed Geocoding API, Maps JavaScript API and Places API as the APIs they expect to need.

**Done (D-072)**
- Route Handlers `app/api/address/suggest` and `app/api/address/reverse`; Google calls in `lib/address-lookup.ts`; guards in `lib/address-api.ts`; `lib/rate-limit.ts`.
- `components/quote-form/address-field.tsx`: plain input without the key; with it, a combobox with suggestions, keyboard support, the "Google Maps" attribution and a "Use my location" button with status messages. `QuoteForm` takes `addressLookupLanguage`; `QuoteSection` sets it when the key exists.
- `proxy.ts` no longer locale-redirects `/api/*`.
- Messages `quoteForm.address` (EN + NL); privacy policy: Google Maps paragraph and recipient; token `fg-attribution`.
- APIs: Places API (New) and Geocoding API are used. Maps JavaScript API is not needed (no Google script in the browser).

**Validation (executed, local production builds)**
- `npm run typecheck`, `npm run lint`, `npm run build` passed (18 static pages, the two API routes dynamic). The placeholder key used for testing does not appear in `.next`.
- Build without a key: no combobox and no location button in the route step (390 and 1440); both endpoints 503; `GET` 405; `/api/nope` 404 without a locale redirect; `/` still 307 → `/nl`.
- Build with a placeholder key, endpoints called directly: 403 without origin headers, cross-site, or with a foreign `Origin`; 400 for short input, non-JSON, wrong or out-of-range coordinates; 502 from both endpoints because Google rejects the placeholder key; 60 of 70 burst requests from one IP served, 10 answered 429, another IP still served; the server log held only the two failure status lines, no address, coordinates or key.
- Browser (Chrome, device emulation 390 and 1440, the two endpoints replaced by canned answers): no request below 3 characters; one debounced request for "Damr"; list with 3 options, attribution "Google Maps" in `rgb(94, 94, 94)`, weight 400, options 44 px high, list inside the viewport; ArrowDown ×2 + Enter fills the second option, keeps focus, stays on the route step and sends no new request; Escape closes; click on an option fills it; a failing server leaves the typed text usable; "Use my location" with permission granted sends coordinates rounded to 5 decimals and fills the address with the status line; with permission denied the field is unchanged and the blocked-access message shows; Next still reaches the shipment step; no horizontal overflow; no exceptions.

**Not validated**
- No real Google key was available: the parsing of real Places and Geocoding responses follows the official documentation but has not run against the live APIs. First thing to check after the key is added.
- The site-wide daily cap was changed after the burst test to count only valid requests that reach Google; typecheck, lint and build passed afterwards, but the cap itself was not exercised.
- Not tested on a real phone (GPS accuracy, the permission prompt on iOS Safari / Android Chrome), with a screen reader, or in Safari/Firefox.
- Behind Hostinger's proxy the per-visitor limit depends on `X-Forwarded-For` being passed through; unverified there. Without it all visitors share one per-minute limit.

**Owner action needed:** in Google Cloud enable Places API (New) and Geocoding API, create a key restricted to those two APIs, set daily quotas and a budget alert; add `GOOGLE_MAPS_API_KEY` to the Hostinger environment variables; redeploy.

**Next:** test with the real key on the live site (both languages, a phone); then decide on driving distance (D-006).

---

## 2026-12-22 — Business email
Branch `feat/contact-email`, stacked on `feat/legal-pages-and-faq` (`ac42a2a`).

**Owner:** add the email address info@ribaltransport.nl; push everything.

**Done:** `businessEmail` in `config/contact.ts`; footer contact column (mailto, `footer.emailLabel`); `{email}` in the contact lines of the privacy policy and the terms (section 1 and complaints); JSON-LD `email`; privacy policy mentions email as contact data and the email provider as recipient (D-071).

**Validation (executed, local production build, Chrome with device emulation):** `npm run typecheck`, `npm run lint`, `npm run build` passed; footer at 390 / 768 / 1440 and both legal pages at 390: no horizontal overflow, no exceptions, `{email}` filled. DNS: the domain's MX records point to Hostinger mail. Not tested: sending a real email to the address.

---

## 2026-12-22 — Terms, privacy policy, FAQ answers, approvals
Branch `feat/legal-pages-and-faq`, stacked on `fix/business-whatsapp-number` (`aa9c7cb`).

**Owner (2026-12-22):** make a Terms & Conditions page and a Privacy Policy page "as you see is best for this website and Netherlands laws"; the Dutch text is good; replies within 24 hours; carrying help, assembly and payment by agreement; cancellation possible; insurance available; vans are a Ford and a Mercedes; open decisions delegated to the engineer.

**Done**
- Shared `components/ui/legal-document.tsx` (`LegalDocument`: intro, titled sections, optional bullet list, optional numbering, `{kvk}`/`{phone}` values); `lib/metadata.ts` `subpageMetadata()`.
- New route `app/[lang]/terms/page.tsx`, 14 numbered sections, EN + NL (D-069). `privacy/page.tsx` now uses `LegalDocument`; the policy is rewritten in 10 sections, EN + NL (D-068). Messages: `terms.*`, `privacy.*`, `legal.back`, `footer.terms`.
- Footer bottom bar links to Privacy and Terms; `sitemap.ts` lists `/terms`.
- FAQ 9 → 14 answers; "within 24 hours" in `howItWorks.steps.quote` and `quoteForm.handoff.openedBody` (D-070).
- Decision log: D-067 (delegated approvals; every PROPOSED entry marked `APPROVED (D-067)`), D-068, D-069, D-070; D-056 superseded; D-015 closed. `content.md`, `user-flow.md`, `architecture.md`, `design-system.md` and `project-requirements.md` synchronized.
- No dependencies added.

**Validation (executed, local production build, Chrome over the DevTools Protocol with device emulation)**
- `npm run typecheck`, `npm run lint`, `npm run build` passed; `/en/terms` and `/nl/terms` prerendered static.
- `/nl/terms`, `/en/terms`, `/nl/privacy` at 390; `/nl/terms` at 768; `/en/privacy` at 1440: no horizontal overflow, no exceptions, footer shows both legal links, `{kvk}` and `{phone}` filled, title and canonical correct; `sitemap.xml` lists both terms URLs.
- Home at 390 (NL), 768 (EN), 1440 (NL): no overflow; FAQ counter runs `01 / 14` → `14 / 14`, Next disables at the end, all cards the same height.
- A first phone screenshot looked clipped; that was plain headless Chrome's minimum window width, not the page (re-checked with device emulation).
- Legal facts checked against sources: the website information duties of Art. 3:15d Dutch Civil Code and the €3.40/kg statutory limit behind Art. 8:1105. The withdrawal-right exception (Art. 6:230p) and the CMR and removal rules are written from the engineer's knowledge and were not re-verified in the statute text.
- Not tested: Safari/Firefox, screen readers, real devices; the live site (not deployed yet).

**Open items**
- Legal review by a lawyer or the business's insurer of both texts (liability, cancellation, retention).
- Business address, email address and VAT number are not published (D-068).
- The owner should send the terms link with every quote (D-069).

**Next recommended action:** owner approval to push and merge both branches; then redeploy on Hostinger and check the live pages.
---

## 2026-12-22 — Business WhatsApp number in the quote form
Branch `fix/business-whatsapp-number` from `main` (`40c8124`).

**Owner:** tested the form on a phone; asked for the business number (ending in 33).

**Done:** `config/contact.ts`: `quoteWhatsapp` removed; `quote-section.tsx` passes `businessPhone.number` (+31 6 85 00 64 33) to the form (D-038 closed). Docs updated (architecture, content, user-flow, decision log).

**Validation (executed, local):** `npm run typecheck`, `npm run lint`, `npm run build` passed; the test number no longer appears in `src/` or in the build output. Live check of `www` (2026-12-22): 308 to the apex, so D-066 works on Hostinger.

---

## 2026-12-17 — www redirect
Branch `fix/www-redirect`, stacked on `docs/live-deployment` (`d5d94af`).

**Owner:** add the `www` redirect now; keep the test WhatsApp number in the form until the end.

**Done:** `next.config.ts`: `redirects()` rule matching host `www.ribaltransport.nl` → `https://ribaltransport.nl/:path*`, permanent (D-066).

**Validation (executed, local `next start` with a spoofed `Host` header)**
- `npm run typecheck`, `npm run lint`, `npm run build` passed.
- Host `www.ribaltransport.nl`: `/`, `/nl`, `/en/privacy?x=1`, `/sitemap.xml` and a public image → 308 to the same path (and query) on `https://ribaltransport.nl`. Host `ribaltransport.nl` and `localhost`: unchanged (`/` → 307 by language, `/nl` → 200).
- Not tested at commit time: the live host. It works only if the Hostinger CDN passes the `www` host header through; otherwise set the redirect in the Hostinger panel instead.

---

## 2026-12-17 — Live on ribaltransport.nl
Branch `docs/live-deployment` from `main` (`08e96bb`).

**Owner:** the Hostinger build passed and the site is live.

**Validation (executed against the live site, curl over IPv4)**
- `/` → 307 to `/nl` (Dutch or no `Accept-Language`) or `/en`; `/nl`, `/en`, both privacy pages, `robots.txt`, `sitemap.xml`, the three icons and the share image → 200; unknown path → 404; `http://` → 301 to `https://`.
- `/nl` head: canonical, hreflang (en, nl, x-default), `og:url` and `og:image` on `https://ribaltransport.nl`; no `localhost` in the HTML; robots and sitemap use the domain. Image optimizer serves WebP.
- Footer links use the business number. The quote form still targets the test number (D-038).
- Not tested: a browser pass on real devices, the WhatsApp handoff on the live site, social previews, Google Rich Results, which commit Hostinger deployed, IPv6 (not available on the test machine).

**Open items**
- `www.ribaltransport.nl` returns 200 instead of redirecting to the apex (D-063).
- D-038 (business WhatsApp number), native Dutch review, privacy text review, FAQ open topics (D-047).

**Next recommended action:** owner approval to restore the business number in the form and to add the `www` redirect.

---

## 2026-12-17 — Next.js security update
Branch `chore/next-security-update` from `main` (`b0432f1`).

**Context:** the Hostinger dependency scan listed eight advisories for `next@16.5.1` (published 2026-12-15) and offered "Auto-fix". Fixed in the repo instead (D-065).

**Done:** `next` and `eslint-config-next` pinned to 16.5.2 (`package.json`, `package-lock.json`). The lockfile was written with npm 11.21.3: the local npm 11.2.0 strips the `libc` fields from it.

**Validation (executed, local, Node 22.14)**
- `npm run typecheck`, `npm run lint`, `npm run build` passed; `npm audit`: 0 vulnerabilities.
- `next start`: `/` → 307 to `/nl` or `/en` by `Accept-Language`; `/nl`, `/en`, `/nl/privacy`, `robots.txt`, `sitemap.xml`, `favicon.ico` → 200; unknown path → 404; image optimizer → 200.
- Not tested: a browser pass of the pages on 16.5.2; the Hostinger build and its re-scan.

**Next recommended action:** push and merge; Hostinger redeploys from `main`; confirm its scan is clean.

---

## 2026-12-17 — Hostinger build fix
Branch `fix/hostinger-build`, stacked on `chore/production-domain` (`3ea26b9`).

**Context:** the owner created a Hostinger Node.js app from the GitHub repo (`main`, Node 22, `npm run build`, env `SITE_URL`). The first build failed: the Tailwind loader's child processes could not connect to Turbopack over loopback (`ECONNREFUSED 127.0.0.1`), which the Hostinger sandbox blocks.

**Done:** `next.config.ts`: `experimental.turbopackPluginRuntimeStrategy: "workerThreads"` (D-064).

**Validation (executed, local, Node 22.14)**
- `npm run typecheck`, `npm run lint`, `npm run build` passed; the build lists the option and the CSS output contains the Tailwind utilities and module styles.
- Not tested: the Hostinger sandbox itself (cannot be reproduced locally); the fix is confirmed only when its next build passes.

**Next recommended action:** push and merge `chore/production-domain` and this branch into `main`, redeploy on Hostinger, then check the running site and connect the domain.

---

## 2026-12-17 — Production domain
Branch `chore/production-domain` from `main` (`9f42802`).

**Owner:** bought `ribaltransport.nl` (no hyphen) at Hostinger.

**Done**
- `src/config/site.ts`: production builds default to `https://ribaltransport.nl`, development to `http://localhost:3000`; `SITE_URL` still overrides (D-061).
- Decision log: D-061 updated; hosting platform recorded as PENDING (D-063).

**Validation (executed)**
- `npm ci` (no `node_modules` in this checkout; lockfile unchanged), `npm run typecheck`, `npm run lint`, `npm run build` passed.
- Build output without `SITE_URL`: `robots.txt`, `sitemap.xml` and the `/nl` head (canonical, hreflang en/nl/x-default, `og:url`, `og:image`) all use `https://ribaltransport.nl`; no `localhost:3000` in the prerendered pages.
- Not tested: the live domain (nothing is deployed yet).

**Open items:** hosting platform and DNS (D-063); `www` → apex redirect at the host; business WhatsApp number in the form (D-038).

**Hosting (owner, same day):** an existing Hostinger shared plan (LiteSpeed, Frankfurt, by its limits Premium). Options and recommendation recorded in D-063.

**Next recommended action:** merge this branch so `main` carries the domain; owner confirms the hPanel Node.js option is included in the plan and connects the GitHub repo (D-063); then connect the domain and run the launch checks. Static export only if Node.js is not available.

---

## 2026-12-09 — Copy proofread (EN + NL)
Branch `fix/copy-proofread` from `main` (`8cfd892`, after merging `feat/seo-metadata` with owner approval). Domain deferred until it is registered (D-061).

**Done** (`src/i18n/messages/en.json`, `nl.json`, D-062)
- EN: "on WhatsApp" instead of "in WhatsApp"; more natural FAQ wording (contractions, "Do you also work outside the Netherlands?"); "You confirm, we drive"; consistent curly quotes for “Not sure”.
- NL: consistent *je/jouw* (slogans were *Uw*); "Jij bevestigt, wij rijden"; smoother About first sentence, moving and form hints; "via WhatsApp"; consistent „…” quotes; "Belastingdienst" capitalised; "Terug naar de homepage".

**Validation:** `tsc --noEmit`, `npm run lint`, `npm run build` passed.

**Open items:** native Dutch review. The *je* form is provisionally approved by the owner.

---

## 2026-12-09 — Favicon, SEO metadata and share image
Branch `feat/seo-metadata` from `main` (`55e4202`, after merging `feat/footer-privacy` with owner approval).

**Done**
- Icons from the logo monogram: `src/app/icon.svg`, `favicon.ico`, `apple-icon.png` (D-058). Share image `public/images/og/ribal-transport-og.jpg` (D-059).
- `config/site.ts` (`siteUrl` from `SITE_URL`, `ogImage`), `lib/metadata.ts` (`pageMetadata()`), layout + privacy metadata, `app/sitemap.ts`, `app/robots.ts`, `components/seo/business-json-ld.tsx` on the home page; messages `metadata.{tagline,description,ogImageAlt}` (D-060).

**Validation (executed, production build with `SITE_URL=https://example.test`)**
- `tsc --noEmit`, `npm run lint`, `npm run build` passed; icons, robots and sitemap prerendered static.
- curl: `/favicon.ico`, `/icon.svg`, `/apple-icon.png`, OG image, `/robots.txt`, `/sitemap.xml` return 200 with correct types; `/nl/privacy` and `/en` heads contain the localized title, description, canonical, hreflang (en, nl, x-default), Open Graph and Twitter tags and the icon links; JSON-LD valid JSON.
- Not tested: real social previews (needs a public URL), Google Rich Results test.

**Open items:** production domain (D-061, set `SITE_URL`); native Dutch review of the meta copy.

**Next recommended action:** owner review; then launch checks (restore the business WhatsApp number in the form, D-038; domain; hosting).

---

## 2026-12-09 — Footer and privacy statement
Branch `feat/footer-privacy` from `main` (`31fb34b`).

**Owner answers:** KvK 42051632 correct (D-053); the form stays on the test number, the footer uses the card number (D-054); no email/address/hours/socials; privacy statement drafted for the client to review (D-056).

**Done**
- `config/contact.ts`: `company` (name, KvK), `businessPhone` (card number), `quoteWhatsapp` (temporary test number); `quote-section.tsx` uses `quoteWhatsapp`.
- `config/navigation.ts`: `homeAnchor()`; header links/CTAs use it (D-057).
- `components/site-footer/site-footer.tsx` added to `app/[lang]/layout.tsx` (D-055); `app/[lang]/privacy/page.tsx` with metadata; messages `footer.*` and `privacy.*` (EN + NL draft).

**Validation (executed, production build, headless Chrome)**
- `tsc --noEmit`, `npm run lint`, `npm run build` passed; `/en/privacy` and `/nl/privacy` prerendered static.
- Footer at 1440 / 768 / 390 and privacy at 1440 (NL) / 390 (EN): no horizontal overflow, logo loads when scrolled into view.

**Open items:** client review of the privacy text (and ideally a legal check); retention term for requests without an assignment; update `COPYRIGHT_YEAR` yearly.

**Next recommended action:** owner review of footer + privacy; then push/merge; then favicon, SEO metadata/OG image and launch checks (restore the business number in the form, D-038).

---

## 2026-12-09 — About replaced with owner photo and text; FAQ 3 / 2 / 1
On `feat/faq-section`.

**Owner requests:** (1) did not like the About section: use the supplied photo with the supplied text; (2) FAQ: 3 vans centred on large screens, 2 on tablets, 1 on phones.

**Done**
- `public/images/about/ribal-delivery-doorstep.webp` (owner photo, converted from PNG with Next's bundled `sharp`, 236 KB). About rewritten (D-048, D-049); messages `about.*` replaced (EN verbatim from the owner, NL draft). `CheckList` removed (no longer used). Coverage "Netherlands and international" now confirmed in content.md.
- FAQ cards sized to exactly 1 / 2 / 3 per view inside the container (D-050).

**Validation (executed, production build, headless Chrome, `/nl`)**
- `npm run typecheck`, `npm run lint`, `npm run build` passed.
- About at 1440 and 390 checked by screenshot. FAQ at 1440 / 768 / 390: three / two / one van visible, first card aligned with the container, Next moves one card, end counter "08 / 08", no overflow, no exceptions.

**Follow-up:** the owner noticed the FAQ vans seemed to drive backwards; they now face left with anticlockwise wheels (D-051). Re-checked at 1440 and 390 (roll negative after Next, end counter "08 / 08", no overflow, no exceptions).

**Follow-up (owner, D-052):** nav label renamed to "Over ons / About us"; FAQ question about transport outside the Netherlands added (9 questions, counter "09 / 09" re-checked at 1440 and 390). Typecheck, lint, build passed.

**Open items:** FAQ open topics (D-047: response time, carrying help, assembly, insurance, payment, cancellation); KvK and van models to confirm.

---

## 2026-12-09 — FAQ slider with van-shaped cards
Branch `feat/faq-section`, stacked on `feat/about-section` (`7e6a96c`).

**Owner request:** the FAQ as a slider with van-shaped cards that move gently (D-046).

**Done**
- `components/brand/van-card.tsx` + `van-card.module.css`; `components/faq-section/{faq-section,faq-slider}.tsx` after About; messages `faq.*` (EN + draft NL), eight questions (D-047, PROPOSED). No dependencies.

**Validation (executed, production build, headless Chrome, `/nl`)**
- `npm run typecheck`, `npm run lint`, `npm run build` passed.
- 1440 / 768 / 390: no horizontal overflow, no exceptions; all cards equal height; Next/Previous move one card (408px desktop, 320px phone) and update the counter; wheels' `--roll` follows the scroll distance; buttons disabled at the ends; bob animation active. First run showed "06 / 08" at the end on desktop (three cards visible); fixed to "08 / 08", and Previous from the end steps back correctly.
- Not tested: real touch devices, Safari/Firefox, screen readers.

**Next recommended action:** owner review of About and FAQ; answers for the open FAQ topics (D-047); then merge, final CTA and footer (KvK after verification).

---

## 2026-12-09 — About & fleet section
Branch `feat/about-section` from `main` (`68a4e4c`, after merging `feat/why-choose-us` with owner approval).

**Owner request:** a professional About section with content that conveys reliability.

**Done**
- Shared `components/ui/check-list.tsx`; `components/about-section/about-section.tsx` (`#about`) after "Why choose us"; messages `about.*` (EN + draft NL). Content only restates confirmed facts (services, private/business, WhatsApp process, values, the two branded vans) (D-045, PROPOSED). No dependencies.

**Validation (executed, production build, headless Chrome)**
- `npm run typecheck`, `npm run lint`, `npm run build` passed.
- `/nl` 390 and 1440, `/en` 768: no horizontal overflow. First screenshots: vans on different baselines and stacked on phones; fixed with equal 3:2 bottom-aligned boxes, two columns at every width; re-checked.

**Open items:** confirm the van models; KvK left out of the section until verified (planned for the footer).

---

## 2026-12-09 — Why choose us section
Branch `feat/why-choose-us` from `main` (`967c9c6`, after merging `feat/how-it-works` with owner approval).

**Done**
- `IconCard` gained `variant="plain"`; new `components/why-us-section/why-us-section.tsx` after "How it works"; messages `whyUs.*` (EN + draft NL). Heading = the card slogan; six values from the card only (D-044, PROPOSED). No dependencies.

**Validation (executed, production build, headless Chrome)**
- `npm run typecheck`, `npm run lint`, `npm run build` passed.
- `/nl` at 390, 1024, 1440 and `/en` at 768, 1280: no horizontal overflow. First desktop screenshot showed the period of "verantwoordelijkheid." wrapping alone; fixed with equal columns and the gold half on its own line, re-checked at 1024 and 1440.

**Next recommended action:** owner review; merge; then "About & fleet" (needs confirmed facts: what can be said about the company and the two vans).

---

## 2026-12-09 — How it works section
Branch `feat/how-it-works` from `main` (`73d3763`, after merging `feat/services-section` with owner approval).

**Done**
- Shared `components/ui/step-timeline.tsx`; `components/how-it-works-section/how-it-works-section.tsx` after the services section; messages `howItWorks.*` (EN + draft NL). Four steps match the real quote flow; no promises on response time or prices (D-043, PROPOSED). No dependencies added.

**Validation (executed, production build, headless Chrome)**
- `npm run typecheck`, `npm run lint`, `npm run build` passed.
- `/nl` 390 and 1440, `/en` 1024: no horizontal overflow; 4 equal columns with a horizontal line on desktop, vertical line on phones; screenshots checked.

**Next recommended action:** owner review; merge; then "Why choose us" (values from the card only).

---

## 2026-12-09 — Services section
Branch `feat/services-section` from `main` (`5505d97`).

**Owner request:** start the services section, icons instead of photos, services as on the company card (D-041).

**Done**
- `config/services.ts` (keys + icon names), shared `components/ui/icon-card.tsx`, `components/services-section/services-section.tsx`; rendered after the quote section in `app/[lang]/page.tsx`.
- Messages `services.*` (EN + draft NL): eyebrow, title, lead, one line per service, closing line. No claims on coverage, prices, speed or insurance (D-042, PROPOSED).
- No dependencies added (Phosphor icons already installed).

**Validation (executed, production build, headless Chrome)**
- `npm run typecheck`, `npm run lint`, `npm run build` passed.
- `/nl` at 390, 768, 1440 and `/en` at 1280: no horizontal overflow; cards 1 / 2 (+ full-width fifth) / 5 columns with equal heights; screenshots at 1440 and 390 checked.
- Not tested: Safari/Firefox, real devices.

**Next recommended action:** owner review of the copy and icons; merge; then "How it works".

---

## 2026-12-09 — Form without review step, test number, short language codes
Branch `feat/form-and-nav-tweaks`, stacked on `feat/quote-form` (`91cdb43`).

**Owner requests:** (1) the form was not steady next to the section intro; (2) no review of the message in the form, go straight to WhatsApp, using test number +31 6 11 95 47 09; (3) language switcher shows NL / ENG instead of full names.

**Done**
- Review step removed (D-039): 3 steps; the last button "Send via WhatsApp" validates and opens WhatsApp (`window.open`), then a status panel with a reopen link replaces the note. Copy box, Edit links and `ReviewStep` removed; `quoteForm.review` → `quoteForm.handoff`; `quoteSection.lead` and `note` reworded (EN + NL).
- `config/contact.ts`: test number (D-038, comment says to restore before launch).
- Quote section (D-040): intro no longer sticky, intro and card top-aligned; `grid-cols-1` on mobile fixes content that was wider than the phone screen (it was clipped, so the earlier overflow check missed it). A fixed card height across steps was tried and dropped (≈400px empty gap in short steps).
- `localeCodes` in `i18n/config.ts`; dropdown trigger, dropdown items and mobile list show NL / ENG; the full name stays for screen readers (D-037).

**Validation (executed, production build, headless Chrome, `/nl`, 390 and 1440px)**
- `npm run typecheck`, `npm run lint`, `npm run build` passed.
- Empty step 1 → 2 errors, focus on Naam; step changes focus the heading; empty step 3 → 5 invalid fields and WhatsApp not opened; valid step 3 → one `window.open` call to `wa.me/31611954709` with the correct decoded message; status shown; reopen link has the same URL; Back keeps values.
- Card top stays at the same position on every step (124px at 1440, 346px at 390); no element wider than the viewport; no exceptions.
- Language: trigger "NL", accessible name "Taal: NL (Nederlands)", items "ENG" / "NL".
- Not tested: real WhatsApp on a phone (owner to test with the test number), Safari/Firefox.

**Next recommended action:** owner tests the form on a phone; then push and merge the three stacked branches; then the next sections.

---

## 2026-12-09 — Multi-step quote form with WhatsApp handoff
Branch `feat/quote-form`, stacked on `feat/hero-refinements` (`de4aa78`).

**Owner decisions (APPROVED):** name and phone first (D-032); dimensions and weight required with a "Not sure" option (D-033); no size cards (D-034); manual addresses for now, extensible to Maps later (D-035).

**Done**
- `lib/quote-request.ts`: steps, fields, per-step validation, message builder, `wa.me` URL (pure functions).
- `config/contact.ts`: WhatsApp number.
- Shared `components/ui/form-field.tsx` (`TextField`, `SelectField`, `TextAreaField`) and `components/ui/step-progress.tsx`.
- `components/quote-form/quote-form.tsx` (client) replaces the static `quote-form-preview.tsx`: four steps, error summary + inline errors, focus management, review with Edit links, WhatsApp link, copy fallback.
- Messages `quoteForm.*` restructured (EN + draft NL), `quoteSection.lead` updated. Implementation details proposed in D-036. No dependencies added.

**Validation (executed, production build, headless Chrome, `/nl`, 390 and 1440px)**
- `npm run typecheck`, `npm run lint`, `npm run build` passed (also after the final wording edits).
- Empty step 1 → 2 errors, focus on the name field; invalid phone → focus on phone; step change focuses the heading; empty shipment step → 5 invalid fields; "Not sure" disables and skips the weight check.
- Review shows all values; Edit returns to the step with values kept; decoded `wa.me` message correct; status panel appears after clicking; no overflow, no exceptions.
- Not re-run in the browser after the last small wording change (message text and review terms only). Not tested: real WhatsApp on iOS/Android, Safari/Firefox, screen readers.

**Open items:** goods-type list and form copy (D-036, Dutch native review); horn file; real-device testing.

**Next recommended action:** owner review on `/nl#quote`; then push and merge `feat/hero-refinements` and `feat/quote-form`; then the next sections (services, how it works).

---

## 2026-12-09 — Hero refinements: white navbar, bigger van, separate quote section
Branch `feat/hero-refinements` from `main` (`1ed0d3a`).

**Owner requests:** white in the navbar background; bigger van on laptops; move the form to the next section; Arabic version of the content (given in chat only, not added to the site); recommendation for the next step.

**Done**
- `glass-light`: 97% ivory instead of 94% beige (D-029b).
- Hero: form removed; text + CTA (5 cols) and van (7 cols into the gutter), at least one screen tall on desktop; CTA visible at all sizes (D-030b). Van width 568 → 702px at 1440, 440 → 553px at 1024.
- New `components/quote-section/quote-section.tsx` (`#quote` moved from the card to the section); form card title is now `h3`. Messages `quoteSection.*` (EN + draft NL).

**Validation (executed, production build, headless Chrome, `/nl`)**
- `npm run typecheck`, `npm run lint`, `npm run build` passed.
- 360 / 768 / 1024 / 1440px: no horizontal overflow at rest or mid-drive; autoplay and replay work; no exceptions. Screenshots: hero at 1440 / 1024 / 360, quote section at 1440.
- Contrast: muted nav text 5.54:1.

**Navbar redesign (owner request):** a beige "parchment" trial (D-029c), then three options previewed on a temporary `/nl/nav-options` page (A parchment, B ledger, C split capsules; page deleted). The owner chose **B** (D-029d): full-width solid cream → beige bar, gold dashed road line, larger logo, olive CTA (`btn-inverse`, new `ButtonLink` variant). Re-validated: typecheck, lint, build; no overflow at 360/768/1024/1440; language dropdown and mobile menu checked by screenshot.

**Next recommended action:** owner review; merge; then decide the quote-form details (step contents, required fields, size options) and build the real form.

---

## 2026-12-08 — Olive theme, beige navbar, hero with van and form placeholder
Branch `feat/hero-section`, stacked on `feat/vehicle-drive-in`.

**Owner requests:** (1) beige navbar, olive site background; (2) one white van with the quote form on the other side, form as a rough first version; (3) on phones show only the front of the van, up to the end of the logo's R; (4) the drive-in should play when the site opens.

**Done**
- `globals.css`: `glass-inverse` replaced by beige `glass-light`; new `scheme-light`; `scheme-inverse` now also sets `--vehicle-shadow`. `<body>` uses `scheme-inverse` (D-029).
- Navbar: green + gold logo, ink links, ink menu toggle; language dropdown restyled light; mobile menu panel stays olive.
- `components/hero/hero.tsx` and `components/quote-form/quote-form-preview.tsx` (static placeholder, not a `<form>`, button does nothing). Home page renders the hero; the demo route is deleted (D-030).
- Phones: van cropped at 78.1% of its width (after the R monogram + gold arc), bleeding off the right edge (D-031).
- `VehicleDriveIn`: new `autoPlay` and `clip` props; the hero drives in once on load, silently (D-026b). Requirements §6 updated with the owner's change.
- Messages: `hero.*`, `quoteForm.*` (EN + draft NL); `home.placeholderTitle` removed.

**Validation (executed, production build, headless Chrome, `/nl`)**
- `npm run typecheck`, `npm run lint`, `npm run build` passed.
- 360 / 768 / 1024 / 1440px: no horizontal overflow at rest or mid-drive; autoplay starts on load and the button is released afterwards; click replays; no exceptions.
- 360px: the visible van ends at x = 355 of 360 (just after the R). 768px: full van (crop limited to < 640px after the first screenshot showed an oversized van on tablets).
- Screenshots checked: desktop layout, phone layout, open language dropdown, open mobile menu.
- Contrast: muted nav text 4.64:1 on 94% beige over olive; gold eyebrow 6.48:1 and cream text 15.46:1 on olive.
- Not tested: real devices, Safari/Firefox, slow networks (on a slow connection the van may start driving before its image has loaded).

**Next recommended action:** owner review on `/nl`; then push and merge `feat/vehicle-drive-in` and `feat/hero-section`, and plan the real multi-step quote form.

---

## 2026-12-07 — Vehicle drive-in animation component
Branch `feat/vehicle-drive-in` from `main` (`56b22a7`).

**Before the task:** three vehicle images in the working tree had been overwritten by the old lossy files from the first zip; restored from `main` on the owner's request.

**Assets (drive-in package `ribal-assets (2).zip`)**
- Logos, unbranded vans: identical to `main`. Branded vans: same size and wheels, larger full-side logo (diff limited to the logo area); both lossless, adopted (D-028).
- New: 8 wheel layers in `public/images/vehicles/wheels/`, `reference/drive-in-demo.html`, `reference/vehicle-wheels.json`, `reference/ASSETS.md`.
- Missing as expected: `public/audio/van-horn.mp3`.

**Done**
- `src/config/vehicles.ts`: typed port of `vehicle-wheels.json` + drive-in timing + horn settings.
- `src/components/vehicle-drive-in/`: `VehicleDriveIn` (server; photo + wheel layers), `DriveInButton` (client; drive state, horn), `vehicle-drive-in.module.css` (layers + keyframes).
- `src/lib/audio-cue.ts`: shared Web Audio unlock/play, silent on failure.
- Messages `vehicleDriveIn.*` in EN and draft NL.
- Temporary route `src/app/[lang]/drive-in-demo/` (noindex). Remove: delete that folder.
- No dependencies added.

**Validation (executed, production build, headless Chrome)**
- `npm run typecheck`, `npm run lint`, `npm run build` passed.
- Reference vs component sampled at 11 times (0–2199ms; body X, chassis Y/rotation, rim angle, rim/blur opacity per layer): max difference 0.0004.
- Rest state: wheel layers opacity 0; screenshot before and after a full drive byte-identical.
- Click during a drive ignored; replay works; Enter and Space start it; class cleared at the end.
- Horn: not requested before interaction; requested once per page; missing file → no exceptions or console errors.
- Reduced motion: no animation, wheel layers hidden.
- No horizontal overflow at 360, 768, 1440px while vans are mid-drive.
- Not tested: real iOS/Android devices, Safari/Firefox, an actual horn file.

**Open items**
- Owner review: D-027, D-028 (focus ring color, new branded images, `sizes`, hint).
- Horn file still to be supplied; Dutch strings need native review.

**Next recommended action:** owner review on `/nl/drive-in-demo`; then push/merge this branch and build the Hero section with `VehicleDriveIn` (deleting the demo route).

---

## 2026-12-07 — Language dropdown, shared components, accent approved
Branch `feat/language-dropdown-shared-components` (stacked on `feat/navbar-refinements`).

**Owner decisions:** accent = logo gold `#C59943` (APPROVED, D-013c). The segmented language switcher was rejected; the owner chose the **dropdown** from three previewed options (D-017c). New rule: anything likely to be reused becomes a shared component (D-025).

**Done**
- Shared: `components/ui/button-link.tsx` (`ButtonLink`: variant, size, arrow), `components/ui/container.tsx`, `components/brand/logo.tsx` (light/dark tone), `components/language-switcher/{language-dropdown,language-list}.tsx`, `config/navigation.ts` (section ids, nav, quote anchor), `lib/cx.ts`.
- `LanguageDropdown` (client): disclosure button (globe + code + caret) → panel with names and a gold check; closes on Escape (focus returns), outside click, focus-out and selection.
- `LanguageList` (server) in the mobile menu; the mobile CTA in the menu now only shows on phones.
- Header recomposed from the shared pieces; old `site-header/language-switcher.tsx` removed.

**Validation (executed)**
- `npm run typecheck`, `npm run lint` and `npm run build` passed.
- Headless Chrome, production build: dropdown has the name "Taal: Nederlands", opens with links `English → /en` and `Nederlands (current) → /nl`; Escape closes it and returns focus; an outside click closes it. Mobile menu, Escape, link-click close, scroll lock, skip link and no overflow (360/390/1280) all re-checked and pass.

**Next recommended action:** owner review of the dropdown; then merge the stack and start the Hero section.

---

## 2026-12-07 — Navbar refinements from owner feedback
Branch `feat/navbar-refinements` (stacked on `feat/design-system`).

**Owner feedback:** rounder "Request a quote" button; the language switcher did not look good; make the navbar float with a slight glass effect.

**Done**
- Radius tokens `rounded-control` (10px: buttons, fields, segmented controls) and `rounded-panel` (16px). `btn` and `field` now use 10px.
- New `glass-inverse` utility (90% olive, 20px blur, cream hairline, `shadow-md`, solid fallback), painted on `::before` so the fixed mobile panel is not trapped by `backdrop-filter`.
- Header is a floating rounded bar inset from the viewport edges; the logo is slightly smaller to suit the 64/72px bar.
- Language switcher redesigned as a segmented control (globe + EN/NL on desktop; full-width English/Nederlands with a visible label on mobile). The diagonal separator and lane underline were removed from the switcher.
- Mobile panel now covers the full viewport behind the floating bar.

**Files:** `src/app/globals.css`, `src/components/site-header/{site-header,language-switcher,mobile-menu}.tsx`, `docs/{design-system,decision-log,progress}.md`.

**Validation (executed)**
- `npm run typecheck`, `npm run lint` and `npm run build` passed.
- Headless Chrome on the production build: no horizontal overflow at 360/390/1280px; menu open, Escape with focus return, link-click close and scroll lock pass; skip link first in Tab order; glass checked by screenshot with temporary injected content scrolled under the bar (desktop and mobile).
- First try at 85% opacity looked greyish over ivory; settled on 90%.

**Awaiting approval:** exact glass values, radii and the segmented switcher (D-017b), plus the open items from the previous entry.

**Next recommended action:** owner review; then merge the branch stack in order and start the Hero section.

---

## 2026-12-07 — Design system foundation applied to the navbar
Branch `feat/design-system` (stacked on `feat/docs-and-navbar`).

**Done**
- Two-layer token system in `globals.css`: palette primitives (`:root`) + semantic Tailwind tokens (colors, type scale, spacing, containers, radius, shadows, easing). Tailwind default colors, fonts, text sizes, radii and shadows are cleared, so only project tokens exist.
- Brief palette checked for contrast; four values adjusted for AA (D-013b).
- Typography: Manrope only, fluid 12-step scale with weights and tracking per token; Dutch-safe heading wrapping and hyphenation.
- Icons: Phosphor installed (`@phosphor-icons/react` 2.1.10, exact version) after evaluation; SSR deep imports.
- CSS component utilities: `btn` + `btn-primary`/`btn-outline` + `btn-sm/md/lg`, `field` (with invalid/disabled), `scheme-inverse` (context-aware focus ring), `nudge-icon`, `lane-underline`.
- Navbar migrated to semantic tokens and Phosphor arrows. Added a diagonal EN/NL separator, a visible language label and row arrows in the mobile menu. The skip link is now a proper button sliding in on focus.
- Placeholder heading uses `text-heading-xl`.

**Files**
- Modified: `src/app/globals.css`, `src/app/[lang]/page.tsx`, `src/components/site-header/{site-header,language-switcher,mobile-menu}.tsx`, `package.json`, `package-lock.json`, `docs/{design-system,decision-log,architecture,progress}.md`.
- New dependency: `@phosphor-icons/react` 2.1.10 (MIT), the owner's preferred icon library; reasons in D-016.

**Validation (executed)**
- `npm run typecheck` passed, `npm run lint` passed, `npm run build` passed (`/en`, `/nl` static).
- Built CSS contains the new semantic utilities. No Phosphor code in client bundles (icon SVG is in the server HTML only).
- Headless Chrome on the production build: no horizontal overflow at 360/390/1280px; Dutch nav on one line at 1280px; menu open, Escape (focus returns), link-click close and scroll lock all work; first Tab shows the skip link at full button size; hover lane underline renders.
- A temporary token preview page (buttons, fields incl. invalid/disabled, status colors, inverse surfaces) was rendered, checked by screenshot and deleted before commit.
- Contrast ratios computed for all text/UI token pairs (see design-system §2).

**Open items / awaiting approval**
- D-013b palette, D-014 Manrope, D-016 Phosphor, D-017 navbar, D-019 CSS component utilities; earlier D-004, D-022–D-024.
- Accent choice: logo gold `#C59943` (proposed) vs the brief's `#C9AC72`.
- Dutch copy still needs native review; there is no favicon yet.

**Next recommended action**
Owner review. After approval: the Hero section (layout, vehicle `ford-transit-white-ribal.webp`, mobile CTA), with the display-font question (D-015) settled there.

---

## 2026-12-07 — Documentation system, localization and navbar
Branch `feat/docs-and-navbar`, based on `docs/git-workflow` (not yet merged into `main`).

**Done**
- Initialized `design-system.md`, `architecture.md`, `user-flow.md`, `decision-log.md`, `progress.md`, `content.md` from existing requirements and confirmed decisions.
- CLAUDE.md: added the mandatory documentation workflow and the creative-initiative rule; updated the scope guard.
- Localization with Next.js built-ins (no dependency): `app/[lang]`, `next/root-params`, JSON dictionaries (EN + draft NL), `src/proxy.ts` redirect from `/`.
- Design tokens in `globals.css` (Tailwind default palette disabled), Manrope via `next/font`, reduced-motion and focus-visible base styles, `lane-underline` utility.
- Navbar: server-rendered header and language switcher, minimal client `MobileMenu`.

**Files**
- Created: `docs/{architecture,content,decision-log,design-system,progress,user-flow}.md`, `src/proxy.ts`, `src/i18n/{config.ts,dictionaries.ts,messages/en.json,messages/nl.json}`, `src/components/site-header/{site-header,language-switcher,mobile-menu}.tsx`.
- Moved: `src/app/layout.tsx` → `src/app/[lang]/layout.tsx`, `src/app/page.tsx` → `src/app/[lang]/page.tsx` (both rewritten).
- Modified: `CLAUDE.md`, `README.md`, `src/app/globals.css`.

**Validation (executed)**
- `npm run typecheck` passed, `npm run lint` passed, `npm run build` passed (`/en`, `/nl` prerendered static; Proxy active).
- HTTP: `/` → 307 to `/en` with `Accept-Language: en`, to `/nl` with Dutch or no header; `/en/xyz` → 404; public images served without redirect.
- Headless Chrome (DevTools Protocol, production build): no horizontal overflow at 360, 390 and 1280px; Dutch labels on one line at 1280px; menu opens (`aria-expanded=true`, scroll locked), Escape closes and returns focus to the button, link click closes; first Tab focuses the skip link; hover shows the lane underline.
- Not tested: real devices, screen readers, Safari/Firefox.

**Open items**
- Approval of PROPOSED decisions D-004, D-013, D-014, D-017, D-022–D-024.
- Dutch copy needs native review; the chosen language is not remembered between visits.
- Section anchors (`#services`, `#how-it-works`, `#about`, `#faq`, `#quote`) point to sections not built yet.
- No favicon. Asset gaps are listed in [architecture.md](architecture.md#assets).
- Assets: replaced by the owner's corrected set in `public/images/` (D-018); filenames match project-requirements §5 again.

**Next recommended action**
Owner review of the navbar and the PROPOSED tokens/font. Then the Hero & quote-form section layout (display font decision D-015, hero vehicle choice, mobile CTA). The form logic follows as a separate task.

---

## 2026-12-07 — Project initialization and cleanup
Removed create-next-app boilerplate, added CLAUDE.md and project-requirements.md, organized assets, added the `typecheck` script and a project README. Typecheck, lint and build passed. Committed to `main` (`c905485`). Workflow documentation followed on branch `docs/git-workflow` (`d862db0`).
