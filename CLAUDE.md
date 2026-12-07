# Ribal Transport — Project Instructions

## Communication and workflow
- Communicate with the project owner in Arabic. Write code, comments, identifiers, filenames and technical documentation in English.
- Read `docs/project-requirements.md` before implementing features. Read other relevant docs when they exist; do not assume missing documents are approved specifications.
- Distinguish approved requirements, proposals and pending decisions. Ask before changing approved branding, scope, architecture or adding dependencies.
- Work incrementally; inspect existing files first. Do not overwrite user assets or unrelated changes. Do not invent company facts, reviews or guarantees.
- After each task, report changes, checks, limitations and next steps.
- Visual and creative initiative is welcome: make reasonable, reversible design choices within the current task and record them as PROPOSED. Ask before changing established brand decisions, expanding scope, adding significant dependencies or making major architectural changes.

## Documentation workflow (mandatory)
Documentation is part of the definition of done, not an optional final step. A new session must be able to continue from the docs alone, without the previous conversation.

**Start of every session**
1. Read this file, then `docs/progress.md` (latest checkpoint and next action).
2. Read the docs relevant to the task (`project-requirements.md`, `decision-log.md`, `design-system.md`, `architecture.md`, `user-flow.md`, `content.md`).
3. Identify the latest APPROVED decisions and resume from the last checkpoint.

**During every task**
- Record significant design and technical decisions in `docs/decision-log.md` with a status: APPROVED (explicitly confirmed by the owner), PROPOSED (recommendation awaiting approval), PENDING (not decided), SUPERSEDED (replaced; link the replacement).
- Keep docs synchronized with the actual implementation. Never silently change approved requirements.
- Record new dependencies and why they are necessary; record limitations, open questions and technical risks.

**After every meaningful task**
- Update `docs/progress.md`: what was done, files created/modified, actual validation results, remaining tasks, next recommended action.
- Update `docs/decision-log.md` and any other affected doc.
- Keep docs concise and avoid duplicating content: each fact lives in one file and others link to it.

## Git workflow
- Never commit directly to `main`. Start each task or part of the work on a dedicated temporary branch created from an up-to-date `main`, named by type and purpose (e.g. `feat/quote-form`, `fix/...`, `docs/...`, `chore/...`).
- Write clear commit messages that describe their content, using conventional prefixes (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `style:`).
- Push the branch and merge it into `main`. Then switch to `main`, pull the updated `main` locally, and delete the temporary branch locally and on the remote.
- Ask the project owner before pushing, merging or deleting branches unless already approved for the current task.

## Engineering standards
- Next.js App Router, TypeScript, Tailwind CSS, ESLint, npm, `src/` directory and `@/*` alias.
- Prefer Server Components; isolate client interactivity at the smallest practical boundary. Never expose server secrets to the client.
- Shared first: anything likely to be reused goes in a shared place (`components/ui`, `components/brand`, `components/language-switcher`, `config/`, `lib/`); feature folders only compose. Check these before creating a new component. Shared components take content as props and never contain copy.
- Use reusable, typed components and clear feature boundaries. Avoid premature abstraction, duplicated logic and unnecessary dependencies.
- Mobile-first, accessible semantic HTML, keyboard support, visible focus, adequate contrast and reduced-motion support.
- Style only with the semantic tokens and component utilities in `src/app/globals.css` (see `docs/design-system.md`); never hardcode hex values in components. Icons: Phosphor only, imported per icon from `@phosphor-icons/react/dist/ssr/<Name>` in Server Components, decorative icons with `aria-hidden`.
- Use centralized design tokens and localized message resources. Develop English first; prepare EN/NL routing and translations. Do not hardcode user-facing copy in components. Dutch is the primary launch-market language.
- Use next/image, responsive sizes, reserved dimensions and optimized local assets. Avoid unnecessary eager loading, heavy animation libraries and layout shifts.
- Validate input, handle failures gracefully, minimize personal data and avoid logging customer addresses or phone numbers unnecessarily.
- Run available lint, TypeScript and build checks after changes; report failures honestly. Use the installed Next.js version's supported commands.

## Scope guard
Implement only what the current task explicitly requests; the current phase is in `docs/progress.md`. Do not implement the quote form, Maps integration, WhatsApp handoff, vehicle animation or audio until explicitly requested. Do not install dependencies without approval. Never treat a proposed design or implementation as approved.
