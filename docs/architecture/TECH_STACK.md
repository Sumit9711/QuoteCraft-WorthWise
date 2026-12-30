# Technology stack

Choose versions from supported stable releases when the dependency first enters the project. Pin the Node LTS version, exact pnpm version and lockfile in Milestone 1. The current Next.js App Router installation guide lists Node.js 20.9 as its minimum. Choose a maintained LTS release compatible with all selected dependencies and CI. Check the installed Next.js release's bundled framework guidance and reconcile generated project instructions with AGENTS.md. [Next.js installation](https://nextjs.org/docs/app/getting-started/installation)

| Phase | Technology | Decision |
| --- | --- | --- |
| Foundation | Next.js App Router, TypeScript strict, pnpm | Single package and deployable app. Prerender crawlable calculator/guide pages, use server components by default, add client components at interactive controls. |
| Foundation | Tailwind CSS, selective shadcn/ui, Lucide | Shared tokens for typography, spacing, color and states. Source-control primitives and test their accessibility. |
| Pricing | React Hook Form, Zod, Decimal.js, Intl | Bounded forms, schemas at trust boundaries, deterministic arithmetic, locale-aware formatting. |
| PDF | React PDF candidate, print CSS fallback | Spike client-side renderer, font embedding, pagination, file size and mobile download. Load renderer on export. Reuse a customer-only view model if moving branded exports to a job. |
| Persistence | Supabase PostgreSQL, Auth SSR, private Storage | Preview/test projects stay separate. Run local migrations and RLS fixtures. Use a constrained end-user client for normal requests. |
| Verification | Vitest, Playwright, GitHub Actions | Unit formulas, tenant isolation integration tests, real mobile and desktop browser flows, and CI evidence. |
| Delivery | Resend candidate | Add on notification milestone with job retries and domain verification. |
| Measurement | PostHog and Sentry candidates | Delay vendor scripts until event schema, consent, PII scrubbing and budget are verified. Use first-party event allowlists and minimal tracing. |
| UX enhancements | Motion and Recharts where justified | Prefer CSS for short transitions. Use charts only for reporting interactions and include tabular alternatives. |
| Billing | Provider-independent adapter | Confirm merchant onboarding and recurring support for the actual Indian entity and verify sandbox integration before choosing a production provider. |
| Deployment | Vercel candidate, portable Next.js build | Use local runs first. Verify hosting terms, region, usage and budgets before any paid service activation. |

Add a durable queue when retries survive process restarts and repeated failures, starting with a Postgres-backed outbox and worker when needed. Consider Inngest if operating that worker becomes a burden. Add Redis only once shared rate limiting or measured DB/cache pressure warrants it. Add dedicated object storage if storage egress or retention economics warrant migration. Reconsider FastAPI only when a measured workload requires a separate runtime. [Supabase with Next.js](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
