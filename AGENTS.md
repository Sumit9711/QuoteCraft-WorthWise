# Project instructions

QuoteCraft + WorthWise is a pricing and quotation SaaS for service businesses, beginning with US residential cleaners. Deliver anonymous pricing and PDF value before introducing accounts. The [original brief](Begin.txt), [roadmap](docs/roadmap/MASTER_PLAN.md) and [current status](docs/roadmap/STATUS.md) govern scope. The product plan was approved and implementation is in progress.

## Architecture and directories

- `src/app` owns Next.js App Router pages, route handlers and access boundaries. `src/components` owns UI primitives and composition. `src/content` owns editorial and calculator copy.
- `src/domain` owns pure TypeScript money, calculation, pricing, quote and entitlement rules. Put industry inputs and formulas in versioned modules. `src/features` owns workflows. `src/server` orchestrates persistence and authorisation. `src/lib` isolates vendors.
- `supabase` owns migrations, seeds and policy tests. `tests` holds integration, browser, accessibility and performance coverage. `scripts` contains repeatable maintenance tools. `docs` contains design, decisions, research and status. See the [stack](docs/architecture/TECH_STACK.md) and [system design](docs/architecture/SYSTEM_DESIGN.md).
- Use strict TypeScript, pnpm, Next.js, React, Tailwind and Supabase PostgreSQL/Auth/Storage when the roadmap calls for them. Use Decimal.js for arithmetic, currency-aware rounding and explicit formula versions. Keep monetary inputs and rounding rules consistent across calculator, preview and PDF.

## Commands and quality

- Phase 0 uses `node scripts/verify-skills.mjs`, `git status --short --branch` and `git diff --check`. From milestone 1, document and wire `pnpm install --frozen-lockfile`, `pnpm dev`, `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:e2e` and `pnpm build`. Add integration and database commands as the corresponding code lands.
- Test formula and rounding boundaries, enforce authorisation server-side and in RLS, test access across two organisations, and inspect real browser journeys at mobile and desktop sizes. Avoid caching private responses. Use private storage, sanitised telemetry and current OWASP ASVS guidance. Customer-facing quote projections exclude internal costs and margins.
- Definition of done includes acceptance tests, relevant lint/type/build/browser checks, security and accessibility review, documentation, changelog, diff review, and a completed milestone branch pushed for review. Report blocked checks with the cause and evidence.

## Workflow and skills

- Read the [workflow](docs/agents/WORKFLOW.md), [handoff](docs/agents/HANDOFF.md) and [skill registry](docs/agents/SKILLS.md). Choose the relevant skills on demand. Route planning and review to Superpowers, interface work to Impeccable and web guidelines, tenant work to Supabase, browser evidence to Playwright, verification to web quality and k6, defensive review to OpenAI and Sentry, billing to approved provider guidance, and acquisition to marketing skills. Check availability and compatibility before use.
- Use a milestone branch, Conventional Commits and one reviewed PR per feature. Use independent worktrees for parallel changes where useful. Update the tracker and changelog. Respect branch protections and never force-push shared branches.
- Resolve routine engineering decisions autonomously within approved milestones. Obtain authorisation for purchases, production deployment, live payments, advertising, external outreach and destructive actions. Preserve existing work and keep secrets and customer data out of Git.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
