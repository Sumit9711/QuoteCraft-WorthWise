# System design

## Boundaries and release sequence

QuoteCraft + WorthWise begins as a single Next.js App Router application with a deterministic TypeScript calculation engine. The public launch candidate lets U.S. residential cleaners price jobs, compare cost and profit, transfer results into a quotation, and download or print a customer copy. The initial three calculators are house cleaning pricing, cleaning business profit, and labor cost. No account is required for this path.

```mermaid
flowchart LR
  Visitor["Public visitor"] --> Public["Prerendered calculator and guide pages"]
  Public --> Browser["Browser forms and local quote draft"]
  Browser --> Domain["Shared calculation and quote domain"]
  Browser --> PDF["Client PDF renderer or browser print"]
  Operator["Signed-in operator"] --> App["Private dashboard and server actions"]
  Recipient["Customer or site visitor"] --> PublicRoutes["Scoped share and widget routes"]
  App --> Service["Tenant-aware application services"]
  PublicRoutes --> Service
  Service --> Domain
  Service --> Auth["Supabase Auth"]
  Service --> SQL["Postgres and RLS"]
  Service --> Files["Private object storage"]
  Service --> Jobs["Durable outbox when delivery launches"]
  Jobs --> Vendors["Email and billing provider adapters"]
  Provider["Billing provider"] --> Hook["Verified webhook handler"]
  Hook --> SQL
```

| Boundary | Responsibility |
| --- | --- |
| App Router | Route layouts, prerendered content, metadata, accessibility, progressive enhancement, private responses |
| Client components | Interactive forms and previews. Keep anonymous contact details in memory for the current page session. Persist a draft only after a privacy-reviewed save workflow is approved. |
| Domain | Pure calculation, money, quote lifecycle and entitlement rules. No network, database, framework, or clock dependency. Inject the effective clock where lifecycle rules need it. |
| Application services | Validated commands, membership checks, authoritative recalculation, idempotency, transactions, inclusion of private fields in staff views only |
| Adapters | Supabase Auth and storage, PDF, email, billing, monitoring and analytics integration |
| Content and configuration | Locale, measurement and brand settings, versioned definitions, editorial explanations, examples, metadata |

Use `src/app` for route groups, `src/components` for shared UI, `src/features` for feature UI and application interfaces, `src/domain` for pure rules, `src/server` for privileged services/repositories and `src/lib` for providers. Keep deployable client and server entry points separate. Migrations and database tests belong under `supabase/`; test journeys and fixtures under `tests/`. Once private features launch, dashboard reads use an authenticated server client with the caller's access context and RLS. Public sharing and widget processing enter dedicated endpoints with constrained inputs and response schemas. See [API design](API_DESIGN.md) and [RLS policies](../database/RLS_POLICIES.md).

Target layout, added as each milestone needs it

```text
src/
  app/          Public content, tools, auth, dashboard, share, embed and API
  components/   UI primitives, forms, tools, dashboard and charts
  features/     User journeys and application interfaces
  domain/       Calculations, money, pricing, quote rules and entitlements
  server/       Actions, policies, repositories, services and jobs
  lib/          Provider adapters and framework integration
  config/       Brand, industry, locale and measurement configuration
  content/      Guides, calculator copy and SEO metadata
public/         Images, icons and licensed fonts
supabase/       Migrations, seeds and policy tests
tests/          Unit, integration, browser, accessibility and performance
scripts/        Developer verification and maintenance
docs/           Planning, reference and operating procedures
.github/        Pull request template and later CI workflows
.agents/skills/ Canonical project skill directory when writable
```

## Calculation and financial boundaries

A registered calculator has a stable ID, slug, category and immutable formula version. Its schema and bounded defaults feed a pure evaluator whose result exposes named outputs and explanatory intermediate totals. Keep formula text, examples, related slugs, test fixtures and SEO copy attached through a registry keyed by calculator ID. Each industry provides input-specific estimators that feed shared money and profitability functions. Store the validated inputs, output snapshot, formula version, currency, and assumptions for saved calculations. Never update a historical result in place.

Use decimal-string transport and Decimal.js with explicit precision and rounding settings. Convert hours to worker-hours exactly once. Multiply workers by duration only when the field means elapsed crew time. Derive base cost from labor, supplies, travel, equipment, overhead and the cost of add-ons. Require a target margin in the interval [0%, 100%). For a cost of USD 100 and a 20% target, the pre-tax target is USD 125, profit is USD 25 and markup is 25%. Show margin on net pre-tax revenue and markup on cost. A zero denominator yields an unavailable ratio.

Proposed quote math order is rounded quantity × unit price per line, sum, apply discount, apply user-configured tax to the applicable discounted base, then round tax once to the currency minor unit and add it to the subtotal. Split allocation and multi-rate tax can wait. For cleaning estimates, apply the minimum charge before discount and show the effective floor, price and margin after discount. Raise an explicit floor or margin warning if the discount lowers either. Cap discounts at the subtotal. Round a recommended target price upward to the minor unit when needed to preserve the requested margin. Use a documented half-up rule on customer line and tax amounts. No assumed sales tax, hidden rate feed or FX conversion. Start with `en-US`, USD and square feet, then qualify each added currency, measurement, and tax configuration with fixture tests.

Basic mode exposes editable assumptions about property size, bedrooms, baths, condition, type and frequency. Advanced mode exposes workers, estimated hours, all cost components, add-ons, discount, tax, target margin and minimum charge. Cover high precision, magnitude bounds, zeros, negatives, pathological percentages, discounts, currency exponents and person-hours. Add scenario comparisons and reusable rate cards after the baseline pricing flow proves useful.

## Quote lifecycle

```mermaid
stateDiagram-v2
  [*] --> DRAFT
  DRAFT --> SENT
  SENT --> VIEWED
  SENT --> ACCEPTED
  SENT --> DECLINED
  SENT --> CHANGES_REQUESTED
  VIEWED --> ACCEPTED
  VIEWED --> DECLINED
  VIEWED --> CHANGES_REQUESTED
  CHANGES_REQUESTED --> SENT
  SENT --> EXPIRED
  VIEWED --> EXPIRED
  CHANGES_REQUESTED --> EXPIRED
  DRAFT --> CANCELLED
  SENT --> CANCELLED
  VIEWED --> CANCELLED
  CHANGES_REQUESTED --> CANCELLED
```

The anonymous PDF is a standalone document. Persistent lifecycle starts with organisations and saved quotes. A draft can be edited in place. Sending freezes a version and issues a scoped link. Changes requested creates a new editable revision, and sending moves the share to the new version through a new link. Terminal quotes can be duplicated into new drafts. A customer may accept or decline only the current shareable version before expiry. Store the accepted version reference, time and a sanitised audit record atomically, and prevent later edits or rate-card changes from mutating the snapshot. Opening a mail-scanner link can create a false view, so derive conversion cohorts from distinct quote IDs and treat view tracking as directional. Keep confidential labor, cost and margin fields out of customer documents, email templates, and share DTOs.
