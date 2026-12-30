# API design

Public calculators run locally in the browser. Private dashboard reads use server components, and first-party browser writes use authenticated server actions or the route contract below where a separate HTTP boundary matters. Both enter shared commands with the same authorization, validation, and transactions. No external partner API is required at MVP.

## Routes and trust boundaries

| Release | HTTP interface | Contract |
| --- | --- | --- |
| M3–4 | `GET /calculators/{slug}`, `GET /quote-generator` | Public content. Inputs stay in browser state and out of URLs, telemetry and server logs. Export uses a validated customer projection. |
| M5–6 | `/api/v1/orgs/{orgId}/customers`, `/saved-calculations`, `/quotes` under the same org prefix | Private REST-shaped resource contracts when required. `GET` lists use opaque cursor over stable sort plus ID, bounded page size, and filters. `POST` creates resources. `PATCH` updates by ID and requires an expected revision where concurrent edits would overwrite data. |
| M7 | `POST /api/v1/orgs/{orgId}/quotes/{id}/send`, `POST .../{id}/cancel`, `POST .../{id}/duplicate` | Explicit quote commands through membership and role checks. Send freezes the version and enqueues delivery in the same transaction. |
| M7 | `GET /share/{token}`, `POST /api/v1/share/{token}/decision` | Fetch a customer-safe published version. POST accept/decline/request-changes with the expected version and bounded payload. Validate scope, version, expiry and revocation inside the write transaction. Prevent indexing and caching. |
| M8 | `GET /embed/{widgetKey}`, `POST /api/v1/widgets/{widgetKey}/estimate`, `POST .../{widgetKey}/leads` | Render a versioned published configuration. Server calculates public ranges where cost formulas must stay private. Validate configured inputs, enforce quotas, and collect consent with lead submission. |
| M9 | `POST /api/v1/orgs/{orgId}/billing/checkout`, `POST .../billing/portal`, `POST /api/webhooks/billing/{provider}` | Subscription owner/billing-admin actions. Hosted checkout and portal. Verify exact webhook bytes with official provider SDK, persist event key before processing, retry asynchronously. |
| M10 | `/api/v1/orgs/{orgId}/jobs` and actual costs under job ID | Capture actual time and expense. Aggregate profit and conversions server-side with an explicit date, currency and cohort dimension. |

Company credentials, staff margin fields and customer-only output each get separate DTOs. Use URL access tokens only in share routes, redact route segments before operational logging, and set `Referrer-Policy: no-referrer`. Mutation endpoints validate CSRF/origin as applicable and treat caller-selected org IDs as scope selectors that must pass server and database checks. Widget frame allowlists are a placement control, and request-level quotas and validation are still required. Third-party cookie access is unnecessary.

## Transport and failures

- JSON requests use structured decimal strings with currency where relevant, bounded quantities, strict schemas, UUIDs for IDs and UTC ISO 8601 instants. Dates printed on quotes are local calendar dates.
- Errors use a stable machine code, safe human message, optional field errors and request ID. Use 400 for invalid contracts, 401 for missing authentication, 403 for insufficient same-tenant capability, 404 for absent or inaccessible resources, 409 for version/state/idempotency conflicts, 413 for oversize and 429 with Retry-After for quotas. Public invalid, expired and revoked links share a neutral unavailable view.
- Create/send/delivery and billing commands use scoped idempotency keys. Reuse with a different payload returns a conflict. Lock membership/roles or revalidate where moves and revocation can race.
- Renew entitlements from verified provider state and stored effective dates. Grant on confirmed events, reconcile duplicated or reordered events, apply usage counters atomically and keep checkout redirects, UI state and billing provider outages separate from the entitlement decision.
- Keep the v1 contract and consumer tests under version control when external consumers exist. Additive changes within v1 keep defaults stable. Breaking changes require versioning and a migration window.
