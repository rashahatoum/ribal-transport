# Ribal Transport — Project Instructions

## Communication and workflow
- Communicate with the project owner in Arabic. Write code, comments, identifiers, filenames and technical documentation in English.
- Read `docs/project-requirements.md` before implementing features. Read other relevant docs when they exist; do not assume missing documents are approved specifications.
- Distinguish approved requirements, proposals and pending decisions. Ask before changing approved branding, scope, architecture or adding dependencies.
- Work incrementally; inspect existing files first. Do not overwrite user assets or unrelated changes. Do not invent company facts, reviews or guarantees.
- After each task, report changes, checks, limitations and next steps. Maintain `docs/progress.md` and `docs/decision-log.md` once initialized; record only actual progress and approved decisions.

## Git workflow
- Never commit directly to `main`. Start each task or part of the work on a dedicated temporary branch created from an up-to-date `main`, named by type and purpose (e.g. `feat/quote-form`, `fix/...`, `docs/...`, `chore/...`).
- Write clear commit messages that describe their content, using conventional prefixes (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `style:`).
- Push the branch and merge it into `main`. Then switch to `main`, pull the updated `main` locally, and delete the temporary branch locally and on the remote.
- Ask the project owner before pushing, merging or deleting branches unless already approved for the current task.

## Engineering standards
- Next.js App Router, TypeScript, Tailwind CSS, ESLint, npm, `src/` directory and `@/*` alias.
- Prefer Server Components; isolate client interactivity at the smallest practical boundary. Never expose server secrets to the client.
- Use reusable, typed components and clear feature boundaries. Avoid premature abstraction, duplicated logic and unnecessary dependencies.
- Mobile-first, accessible semantic HTML, keyboard support, visible focus, adequate contrast and reduced-motion support.
- Use centralized design tokens and localized message resources. Develop English first; prepare EN/NL routing and translations. Do not hardcode user-facing copy in components. Dutch is the primary launch-market language.
- Use next/image, responsive sizes, reserved dimensions and optimized local assets. Avoid unnecessary eager loading, heavy animation libraries and layout shifts.
- Validate input, handle failures gracefully, minimize personal data and avoid logging customer addresses or phone numbers unnecessarily.
- Run available lint, TypeScript and build checks after changes; report failures honestly. Use the installed Next.js version's supported commands.

## Scope guard
The current phase is documentation and starter cleanup only. Do not implement the landing page, quote form, Maps integration or animation until explicitly requested. Do not install dependencies during cleanup. Never treat a proposed design or implementation as approved.
