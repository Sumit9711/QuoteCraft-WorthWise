# Testing strategy

| Layer | Coverage and evidence |
| --- | --- |
| Lint, type and build | Frozen pnpm install, formatting, lint, strict types, production build; report exact command and result |
| Vitest | Formula fixtures, safe limits, decimal rounding including 0/2/3 digit currencies, formatting, validation, lifecycle and entitlements |
| Integration | Auth, role membership, organisation isolation, quote transactions, share revocation and races, storage, duplicate webhooks and atomic quotas |
| Playwright | Anonymous calculator to PDF, signup/reset/login, dashboard, customer create/edit, quote edits/approval, sandbox subscriptions, cross-origin embed |
| Visual and accessibility | Capture and review pages at 360, 390, 768, 1024 and 1440 px; keyboard, focus, reduced motion, zoom and errors; automate axe where appropriate |
| Performance | Lighthouse on production build and authorised k6 staging probes; compare baseline and candidate with fixed fixtures |

Milestone 1 adds least-privilege GitHub Actions with pinned action revisions, frozen install, formatting, lint, types, unit/build and browser smoke. Later milestones add PostgreSQL integration and security scanning where supported. Store synthetic screenshots and CI traces only. Validate PDF content, pagination, fonts and amounts directly. Run cross-tenant operations as ordinary users and documented roles. Test recovery from interrupted operations using deterministic fixtures.

Targets are Lighthouse Performance 90+, Accessibility 95+, SEO 95+ and Best Practices 95+. When sufficient real-user data exists, monitor p75 LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1. [Web Vitals](https://web.dev/articles/vitals)
