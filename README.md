# Ribal Transport

Website for Ribal Transport, a transport company in the Netherlands. The planned site is a fast, mobile-first landing page that turns visitors into quote requests via WhatsApp. It is built in English first, with Dutch (the primary launch language) added after.

## Tech stack

- Next.js 16.5 (App Router, Turbopack)
- React 19.3
- TypeScript 5 (strict)
- Tailwind CSS 4.3 (via `@tailwindcss/turbopack`)
- ESLint 10 (`eslint-config-next`)
- npm

## Getting started

Requires Node.js and npm.

```bash
npm install
npm run dev
```

The development server runs at http://localhost:3000. Visiting `/` redirects to `/nl` or `/en` based on the browser language.

## Validation commands

| Command             | Purpose                                                       |
| ------------------- | ------------------------------------------------------------- |
| `npm run typecheck` | Generates Next.js route types, then runs `tsc --noEmit`       |
| `npm run lint`      | Runs ESLint                                                   |
| `npm run build`     | Creates a production build                                    |
| `npm run start`     | Serves the production build (run `npm run build` first)       |

## Project structure

```
docs/                     Project documentation
public/images/brand/      Logo assets (WebP + traced SVG)
public/images/vehicles/   Vehicle images
public/audio/             Audio assets (none yet)
src/app/[lang]/           Localized routes (en, nl) and root layout
src/app/globals.css       Design tokens and global styles
src/components/           UI components grouped by feature
src/i18n/                 Locale config, dictionaries and message files
src/proxy.ts              Redirects unprefixed paths to a locale
```

## Documentation

- [CLAUDE.md](CLAUDE.md) — permanent project instructions, documentation and Git workflow
- [docs/progress.md](docs/progress.md) — latest checkpoint and next action (start here)
- [docs/project-requirements.md](docs/project-requirements.md) — approved requirements and pending decisions
- [docs/decision-log.md](docs/decision-log.md) — decisions with APPROVED / PROPOSED / PENDING / SUPERSEDED status
- [docs/design-system.md](docs/design-system.md) — tokens, typography, components
- [docs/architecture.md](docs/architecture.md) — structure, rendering, localization, integrations, assets
- [docs/user-flow.md](docs/user-flow.md) — page structure and quote flow
- [docs/content.md](docs/content.md) — confirmed business information and copy status
- [AGENTS.md](AGENTS.md) — Next.js agent notes, managed by `next dev`

## Git workflow

Each task is done on a temporary branch from `main` with descriptive commit messages. After the branch is merged, pull the updated `main` and delete the branch. See [CLAUDE.md](CLAUDE.md#git-workflow).

## Status

Foundation stage. The EN/NL routing and the navbar are in place, with the navbar design still awaiting approval. The rest of the landing page, the quote form and the integrations are not built yet. See [docs/progress.md](docs/progress.md).
