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

The development server runs at http://localhost:3000.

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
public/imgs/brand/        Logo assets
public/imgs/vehicles/     Vehicle images
public/audio/             Audio assets (none yet)
src/app/                  App Router routes, root layout, global styles
```

## Documentation

- [CLAUDE.md](CLAUDE.md) — permanent project instructions and engineering standards
- [docs/project-requirements.md](docs/project-requirements.md) — approved requirements and pending decisions
- [AGENTS.md](AGENTS.md) — Next.js agent notes, managed by `next dev`

## Git workflow

Each task is done on a temporary branch from `main` with descriptive commit messages. After the branch is merged, pull the updated `main` and delete the branch. See [CLAUDE.md](CLAUDE.md#git-workflow).

## Status

Project setup and cleanup. The default starter content has been removed. The home page is a placeholder that shows only the company name. No features have been built yet. They will be added one at a time once their requirements and designs are approved.
