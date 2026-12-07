# Progress

Latest checkpoint first. Each entry: what was done, files, validation, open items, next action.

## Current phase
Foundation in place: documentation system, localization architecture and navbar (design PROPOSED). Landing-page sections, quote form, Maps, WhatsApp handoff and vehicle animation are not built.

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
- project-requirements §5 lists asset filenames that no longer match `public/imgs/` (D-012); updating it needs owner permission.

**Next recommended action**
Owner review of the navbar and the PROPOSED tokens/font. Then the Hero & quote-form section layout (display font decision D-015, hero vehicle choice, mobile CTA). The form logic follows as a separate task.

---

## 2026-12-07 — Project initialization and cleanup
Removed create-next-app boilerplate, added CLAUDE.md and project-requirements.md, organized assets, added the `typecheck` script and a project README. Typecheck, lint and build passed. Committed to `main` (`c905485`). Workflow documentation followed on branch `docs/git-workflow` (`d862db0`).
