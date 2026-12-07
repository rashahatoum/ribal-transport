# Design System

Status per item follows [decision-log.md](decision-log.md). Tokens are defined once in `src/app/globals.css` (`@theme`); Tailwind's default palette is disabled so only these colors exist.

## Principles (APPROVED direction, D-010)
Premium, minimal, European. Dark olive, warm ivory/beige, matte gold accents. Strong hierarchy, balanced whitespace, realistic vehicle imagery, subtle purposeful motion.

Avoid: generic logistics templates, heavy gradients and shadows, decorative gold effects, over-rounded cards, clutter, emoji icons, heavy animation, exaggerated claims.

Signature motif (PROPOSED): the **dashed lane marking** from the logo, used sparingly as a functional accent: navigation hover/active underline, and later candidates such as progress indicators and section dividers.

## Color
| Token | Value | Status | Use |
|---|---|---|---|
| `olive-950` | `#10200F` | APPROVED | Primary brand; dark surfaces; text on light |
| `olive-900` | `#182C17` | PROPOSED | Raised dark surfaces |
| `olive-800` | `#22391F` | PROPOSED | Hover on dark surfaces |
| `olive-700` | `#34502F` | PROPOSED | Borders/details on dark |
| `ivory` | `#FAF3EA` | PROPOSED | Page background; text on dark (sampled from logo) |
| `sand` | `#ECE2D0` | PROPOSED | Alternate light sections |
| `stone` | `#B9AE98` | PROPOSED | Muted lines/text on dark |
| `gold` | `#C49B45` | PROPOSED | Accent, CTA background (sampled from logo arc) |
| `gold-soft` | `#D6B56F` | PROPOSED | CTA hover |
| `gold-deep` | `#8A6A2A` | PROPOSED | Gold text on light backgrounds |

Contrast (computed, WCAG 2.x): `ivory` on `olive-950` ≈ 15:1; `gold` on `olive-950` ≈ 6.6:1 (AA for normal text); `olive-950` on `gold` CTA ≈ 6.6:1. Gold must not be used for small text on ivory; use `gold-deep` and verify contrast.

## Typography
- **UI/body (PROPOSED, D-014):** Manrope (variable, `next/font/google`, CSS variable `--font-manrope` → `font-sans`). Clean geometric humanist sans, good Dutch readability, wide weight range.
- **Display (PENDING, D-015):** options to evaluate with the hero:
  1. Manrope at 700–800 with tight tracking (no extra font, lowest cost).
  2. A slightly expanded grotesk (e.g. Archivo with `wdth` axis) echoing the wide-tracked "TRANSPORT" wordmark.
- Small uppercase labels: `text-xs`, `font-semibold`, `tracking-[0.2em]` (used for the EN/NL switcher and menu numbering).

## Shape, spacing and motion
- Corners: near-square, `rounded-[2px]` for buttons (PROPOSED). Avoid pill and heavily rounded cards.
- Container: `max-w-7xl`, side padding `px-5` / `sm:px-8`.
- Touch targets ≥ 44px (`h-11`, `size-11`, `min-h-11`).
- Motion: transforms/opacity only, 280–300ms, ease `cubic-bezier(0.2, 0.7, 0.2, 1)`. `prefers-reduced-motion` disables smooth scrolling and shortens all transitions/animations globally.
- Focus: 2px gold outline with 3px offset on `:focus-visible`.

## Breakpoints
Tailwind defaults plus custom `nav` = 80rem (1280px) for the desktop navigation (PROPOSED, D-024).

## Components

### Navbar
Implemented in `src/components/site-header/` (PROPOSED, D-017).
- **Bar:** sticky, `olive-950`, hairline `gold/15` bottom border; height 64px mobile, 80px desktop.
- **Logo:** `ribal-logo-transparent.webp` (ivory + gold, transparent) at 40px / 48px height; links to locale home.
- **Desktop (≥ `nav`):** centered links in `ivory/75`, `ivory` on hover with dashed gold lane underline; right cluster with compact `EN · NL` switcher (active in gold with lane underline) and gold CTA "Request a quote" with arrow nudging right on hover.
- **Tablet (`sm` to `nav`):** logo, CTA, menu button.
- **Mobile (< `sm`):** logo and menu button. The menu button is a custom two-line glyph (ivory + shorter gold line) morphing into an ×.
- **Mobile menu:** full-height `olive-950` panel under the bar; large links numbered `01–04` in gold (echoing the section numbering), full language names, full-width CTA at the bottom.
- **Accessibility:** skip link (first tab stop), `nav` landmarks with labels, disclosure button with `aria-expanded`/`aria-controls`, Escape closes and returns focus, link click closes, page scroll locked while open, panel hidden from the a11y tree when closed (`visibility: hidden`), `hreflang`/`lang` on language links.

## Assets
See [architecture.md](architecture.md#assets) for the inventory and known issues.
