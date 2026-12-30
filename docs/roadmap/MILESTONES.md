# Milestones

Effort is in engineering days for one person. Each pull request title is proposed. Dates depend on approval, recruiting and provider access.

## 0. Planning and setup

| Field | Plan |
| --- | --- |
| Dependencies | — |
| User story | Founder can approve a scoped plan and resume from Git |
| Objective and tasks | Audit workspace and skills, research competitors and demand, plan architecture, private repository and initial branch |
| Relevant skills | Planning, review, market research |
| Responsibilities | Architect, Product, DevOps |
| Deliverables | Planning package and reproducible handoff |
| Acceptance | All required planning files reviewed, private remote milestone traceable or listed as blocked |
| Verification | Document links, registry, Git diff and destination checks |
| Estimated days | 3–6 |
| Main risks | GitHub write access, toolchain and incomplete market evidence |
| Branch | docs/foundation-and-product-plan |
| Pull request title | Document product plan and engineering foundation |
| Status | In review |

## 1. Application foundation

| Field | Plan |
| --- | --- |
| Dependencies | 0 + approval |
| User story | Developer can run the app and CI from a clean clone |
| Objective and tasks | Pin stable stack; scaffold App Router, route boundaries, tokens, fixtures, lint, format, types and CI |
| Relevant skills | Next.js, React, Impeccable, Playwright |
| Responsibilities | Architect, Frontend, Design, DevOps, QA |
| Deliverables | Runnable shell, toolchain lock, GitHub Actions and shared components |
| Acceptance | One-command local startup and all CI checks pass; responsive shell with accessible navigation |
| Verification | Clean install, production build, browser smoke and keyboard check |
| Estimated days | 4–7 |
| Main risks | Runtime mismatch or unavailable browser installation |
| Branch | feat/project-foundation |
| Pull request title | Establish application shell, design tokens and CI |
| Status | In progress; source present, dependency installation and verification blocked |

## 2. Calculation engine

| Field | Plan |
| --- | --- |
| Dependencies | 1 |
| User story | Operator can reproduce pricing from editable inputs |
| Objective and tasks | Build typed calculator registry, exact money and validation; define discount, tax and version semantics |
| Relevant skills | TDD, Node patterns |
| Responsibilities | Calculator, Backend, QA |
| Deliverables | Domain modules and verified worked examples |
| Acceptance | Repeatable results, margin/markup distinction, per-currency rounding and bounds |
| Verification | Fixtures for zero, negative, overflow, rounding boundaries, multi-worker and conflicts |
| Estimated days | 5–8 |
| Main risks | Ambiguous burdened rate, rounding order and minimum rules |
| Branch | feat/calculation-engine |
| Pull request title | Build deterministic pricing and money engine |
| Status | Planned |

## 3. Public calculators

| Field | Plan |
| --- | --- |
| Dependencies | 2 |
| User story | Cleaner can price a job and inspect its costs before signing up |
| Objective and tasks | Build pricing, profit and labour tools, basic/advanced flows, worked examples, analytics and technical SEO |
| Relevant skills | Impeccable, SEO audit, Playwright |
| Responsibilities | Frontend, Calculator, Design, SEO, QA |
| Deliverables | Three crawlable calculators and directory; quote handoff interface |
| Acceptance | Comparable profit breakdown with editable assumptions, locale-ready units, accessible forms |
| Verification | Real browser flows, five viewports, focused accessibility and performance audit |
| Estimated days | 6–10 |
| Main risks | Unrealistic defaults or confusion with consumer search intent |
| Branch | feat/cleaning-calculators |
| Pull request title | Launch three cleaning calculators and organic landing pages |
| Status | Planned |

## 4. Quote builder and PDF

| Field | Plan |
| --- | --- |
| Dependencies | 2,3 |
| User story | Cleaner can download a professional quote for a real job |
| Objective and tasks | Transfer public prices to editable lines; support branding fields, dates, terms, discount and tax; render print/PDF |
| Relevant skills | PDF, Playwright, design |
| Responsibilities | Frontend, Calculator, Backend, QA |
| Deliverables | Anonymous quote generator and early MVP |
| Acceptance | Preview matches PDF and preserves currency/rounding; internal cost data omitted; PII stays in RAM |
| Verification | Browser handoff and download, PDF content inspection, mobile and empty-state checks |
| Estimated days | 5–9 |
| Main risks | Font coverage, multi-page rendering, user confusion over drafts |
| Branch | feat/quote-generator |
| Pull request title | Generate professional quotations from calculator results |
| Status | Planned |

## 5. Organisations and auth

| Field | Plan |
| --- | --- |
| Dependencies | 1 |
| User story | Owner can sign in and access only their own workspace |
| Objective and tasks | Provision tenants and roles; session/reset flows; migrations, seed and RLS matrix |
| Relevant skills | Supabase, PostgreSQL, defensive security |
| Responsibilities | Backend, Database, Security, QA |
| Deliverables | Auth and workspace onboarding; policy tests |
| Acceptance | Member/owner policy matrix holds for API and database; no tenant crossover |
| Verification | Role, membership and two-tenant isolation tests; session/browser coverage |
| Estimated days | 5–9 |
| Main risks | Policy drift or auth callback/cache leaks |
| Branch | feat/authentication |
| Pull request title | Add organisation-based authentication and database isolation |
| Status | Planned |

## 6. Workspace and customers

| Field | Plan |
| --- | --- |
| Dependencies | 4,5 |
| User story | Operator can return to saved customers, calculations and quotes |
| Objective and tasks | Build dashboard, profile, customers, services, rate cards, saves, duplicates and numbering |
| Relevant skills | Supabase, React, Playwright |
| Responsibilities | Frontend, Backend, Database, QA |
| Deliverables | Workspace and persisted business records |
| Acceptance | Historical numbers and versions remain stable across rate changes; quota and search enforced |
| Verification | CRUD, multi-tenant list/export, number concurrency and mobile checks |
| Estimated days | 7–11 |
| Main risks | PII lifecycle and duplicate imports |
| Branch | feat/customer-management |
| Pull request title | Save customers, rates and quotations in the workspace |
| Status | Planned |

## 7. Quote sharing and lifecycle

| Field | Plan |
| --- | --- |
| Dependencies | 6 |
| User story | Customer can securely view and respond to a quote |
| Objective and tasks | Create scoped links, immutable customer snapshots, events, expiry and resend/reminders |
| Relevant skills | Defensive security, Supabase, Playwright |
| Responsibilities | Backend, Security, Database, QA |
| Deliverables | Share and response workflow, event history and delivery abstraction |
| Acceptance | Revocation and expiry work; concurrent responses resolve consistently; customer projection stays minimal |
| Verification | Lifecycle transitions, email retry, expired/revoked links, public HTML and PDF privacy checks |
| Estimated days | 7–12 |
| Main risks | Link forwarding, automated link previews, email delivery |
| Branch | feat/quote-management |
| Pull request title | Add secure quotation sharing and approvals |
| Status | Planned |

## 8. Widgets and leads

| Field | Plan |
| --- | --- |
| Dependencies | 5,6 |
| User story | Operator can collect qualified requests from their website |
| Objective and tasks | Configure price ranges and origins, publish iframe, consent and lead capture, branding, usage and inbox |
| Relevant skills | API design, frontend, security review |
| Responsibilities | Frontend, Backend, Security, QA |
| Deliverables | Embeds, submissions and lead workflow |
| Acceptance | Verified permitted sites can embed; direct abuse is limited; sensitive rates stay server-side |
| Verification | Real cross-origin fixtures, keyboard/a11y, quota and duplicate request tests |
| Estimated days | 7–12 |
| Main risks | Origin controls alone cannot enforce request authorisation |
| Branch | feat/embedded-widget |
| Pull request title | Publish estimate widgets and capture leads |
| Status | Planned |

## 9. Billing and entitlements

| Field | Plan |
| --- | --- |
| Dependencies | 5,6; eligibility |
| User story | Owner can subscribe and manage access without support |
| Objective and tasks | Implement provider adapter and sandbox checkout, portal, webhooks, refunds, grace periods and quotas |
| Relevant skills | Payment provider docs, defensive webhook review |
| Responsibilities | Backend, Security, Product, QA |
| Deliverables | Sandbox billing and server entitlements |
| Acceptance | Duplicate and reordered events converge; quotas atomic; paid routes reject invalid entitlements |
| Verification | Sandbox subscribe/change/cancel, failed payments, replay/idempotence and concurrent usage checks |
| Estimated days | 6–10 |
| Main risks | Founder onboarding eligibility, taxes or payment friction |
| Branch | feat/subscription-billing |
| Pull request title | Add sandbox subscriptions and server-side entitlements |
| Status | Planned |

## 10. Profit and conversion reporting

| Field | Plan |
| --- | --- |
| Dependencies | 6,7 |
| User story | Operator can see what they earned and where estimates drifted |
| Objective and tasks | Record job actuals, compare snapshots, show quote funnel and variance; report currencies independently |
| Relevant skills | Postgres, React, analytics |
| Responsibilities | Calculator, Database, Frontend, Product |
| Deliverables | Estimated vs actual data and business reporting |
| Acceptance | Totals reconcile with fixtures and cross-currency aggregation requires explicit semantics |
| Verification | Variance, currency grouping, tenant boundaries and chart accessibility |
| Estimated days | 6–10 |
| Main risks | Inconsistent actual-cost entry and small samples |
| Branch | feat/business-analytics |
| Pull request title | Compare quoted profit with completed job costs |
| Status | Planned |

## 11. SEO and growth expansion

| Field | Plan |
| --- | --- |
| Dependencies | 3,4; demand evidence |
| User story | Search visitor can find a calculator or guide for a concrete question |
| Objective and tasks | Publish helpful original guides, expand calculator cluster and test related-tool links and onboarding |
| Relevant skills | SEO, content strategy, web quality |
| Responsibilities | SEO, Growth, Product, Frontend |
| Deliverables | Editorial pages, sitemap, measurement and experiment backlog |
| Acceptance | Each page serves distinct intent and avoids indexing private or duplicate content |
| Verification | Rendered HTML, canonical/redirect checks and Search Console review when authorised |
| Estimated days | 5–9 |
| Main risks | Thin pages or mixed consumer and operator intent |
| Branch | feat/seo-content |
| Pull request title | Expand the residential cleaning calculator and guide cluster |
| Status | Planned |

## 12. Release readiness

| Field | Plan |
| --- | --- |
| Dependencies | 7,8,9,10,11 |
| User story | Founder can operate and recover a beta service |
| Objective and tasks | Review controls, restore staging data, exercise rollbacks, run accessibility and load checks |
| Relevant skills | Security review, Playwright, k6, Sentry |
| Responsibilities | Security, QA, DevOps, Reviewer |
| Deliverables | Readiness report, budgets, restore evidence and triage board |
| Acceptance | All release blockers resolved; agreed SLOs and recovery objectives tested |
| Verification | Accessible keyboard flows, authorised staging load, backup restore and dependency review |
| Estimated days | 5–9 |
| Main risks | Untested restore paths and regression under traffic |
| Branch | chore/release-readiness |
| Pull request title | Verify security, performance and recovery before beta |
| Status | Planned |

## 13. Controlled beta

| Field | Plan |
| --- | --- |
| Dependencies | 12 + launch authorisation |
| User story | Pilot operators can submit feedback while using real workflows |
| Objective and tasks | Run approved cohort, collect usability and payment evidence, triage failures and decide next investment |
| Relevant skills | Research, launch, analytics |
| Responsibilities | Product, Growth, Support via DevOps, QA |
| Deliverables | Beta scorecard, issue backlog and continue/change decision |
| Acceptance | Agree decision using activation, repeated use, payment and incident thresholds |
| Verification | Production smoke once authorised; interviews and cohort review |
| Estimated days | 5–10 |
| Main risks | Recruitment lead time, retention time and policy review |
| Branch | chore/controlled-beta |
| Pull request title | Prepare controlled beta and document pilot outcomes |
| Status | Planned |
