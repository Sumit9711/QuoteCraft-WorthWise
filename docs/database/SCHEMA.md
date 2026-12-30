# PostgreSQL schema plan

Use UUID entity keys, UTC `timestamptz` event timestamps, `date` for local calendar dates, and ISO currency codes for recorded amounts. Use `numeric(24,8)` for intermediate quantities and rates, `bigint` minor units for booked monetary amounts, and bounded decimal strings in JSON contracts. Persist an immutable currency code and exponent per finalized quote. Use versioned JSONB for validated, immutable snapshots and small rule sets. Use typed columns for membership, states, time, money and search keys. Avoid mixing currencies in an aggregate without an explicit conversion policy.

Each tenant row has a required `organisation_id` referencing the organisation. Each tenant-owned parent exposes a unique `(organisation_id, id)` pair. Use that pair for child foreign keys, including optional references when present, so a child cannot resolve to a different tenant. Organisations, profiles, public calculator definitions and unassigned webhook ingress have distinct boundary rules. Use migrations for tables, grants, RLS, functions and indexes. Seed synthetic inputs and two isolated tenants in local and CI projects.

| Entity | Key or references | Principal fields, invariants, indexes |
| --- | --- | --- |
| profiles | PK `id` = Auth user ID | Display name, locale and notification preferences. User-owned. Link actor history through a nullable ID. |
| organisations | PK `id`, unique slug | Name, timezone, locale, defaults, status and next quote number. Org-owned branding. Validate settings versions. |
| organisation_members | PK `(organisation_id, user_id)` | Role, status and invitation metadata. Index `(user_id, organisation_id)` for selection. Serialize owner removal to preserve one active owner. |
| customers | PK `id`, tenant FK | Name, contact and address. Index org plus normalized lookup value, with moderate query limits. Archive and support managed erasure. |
| services | PK `id`, tenant FK | Display label, unit, tax category, active status. Index org plus active and name. |
| rate_cards | PK `id`, optional service FK | Versioned pricing rules and effective date. Unique org + logical key + version, with an index for current lookup. Server-owned confidential rules. |
| calculator_versions | PK `id`, unique `(calculator_key, version)` | Stable definition key, formula version, content revision, release status and registered schema. Service-owned append-only published versions. |
| saved_calculations | PK `id`, calculator version FK | Validated input/result snapshots, currency, assumptions, author. Index org plus updated time and ID. |
| quotes | PK `id`, optional customer and saved-calculation FKs | Number, status, date/expiry, memo, revision counter and accepted-version reference. Partial unique number per org once allocated. Index org, status, modified timestamp and ID. |
| quote_items | PK `id`, quote FK, optional service FK | Position, item label, quantity/rate, line total and visibility. Unique org + quote + position. Draft contents only. |
| quote_versions | PK `id`, quote FK | Version, immutable customer JSON, totals, currency, terms, commercial snapshot reference and created time. Unique org + quote + sequence. Accepted version FK also scopes to quote. Store internal snapshot separately from customer projection. |
| quote_events | PK `id`, quote FK, optional version FK | Event type, safe actor attribution, timestamp and bounded metadata. Index org plus quote, time and ID. Append-only except retention/erasure maintenance. |
| quote_share_links | PK `id`, quote version FK | Different tokens per issue, indexed unique verifier, scope, revoked time and expiry. Expiry index for purge. Service-owned writes through quote lifecycle commands. |
| leads | PK `id`, optional customer and widget-submission FKs | Contact details, source, consent evidence, status. Unique conversion when linked to a submission; index org, status, created time. |
| jobs | PK `id`, optional accepted quote version FK | State, completion date, actual currency and estimated snapshot reference. Index org plus completed date. |
| actual_job_costs | PK `id`, job FK | Category, labor quantity or amount, input source and incurred date. Index org + job; enforce job currency. |
| widgets | PK `id`, unique public key | Published configuration/version, private rate card FK, frame allowlist, public labels and state. Published revisions retained with submitted numbers. |
| widget_submissions | PK `id`, widget FK | Widget revision, bounded estimate summary, submission key, consent evidence and expiry. Unique org + widget + submission key. |
| subscriptions | PK `id`, tenant FK | Provider, external subscription/customer references, lifecycle, provisioned-through and event version times. Unique provider + external subscription ID. Index org and status. |
| entitlements | PK `(organisation_id, feature_key)` | Effective grants, quota limits, source and grace dates. Server-owned billing projection. |
| usage_records | PK `(organisation_id, feature_key, period_start)` | Atomic period counter, period boundaries. Include a separate scoped deduplication ledger for commands consuming quotas exactly once. |
| webhook_events | PK `(provider, provider_event_id)` | Ingress in unexposed schema; optional tenant FK after verified routing. Received/processed time, attempt count, status, classified error and minimal input. Index pending status plus retry time. |
| notifications | PK `id`, optional entity reference | Channel, template, attempt time, status, idempotency key and recipient reference. Index status + retry time. Workers discard payload copies after delivery when possible. |
| audit_logs | PK `id`, tenant FK for tenant events | Actor, action, resource kind/ID, request ID and classification. Index org + time + ID. Minimal metadata; provider/platform events have separate service-only access. |

## Transactions and retention

- Take row locks on the quote and share record before a send, decision, cancel, or expiry transition. Verify the expected revision, record one canonical event, and store any delivery outbox record transactionally. Allocate quote numbers under an org counter row lock. External email delivery happens after commit and cannot create a second send event.
- Promote and replace membership roles under one organisation lock. Bootstrap the organisation and owner membership in one narrowly scoped function. Make cross-tenant joins explicit and use composite uniqueness/FKs for links.
- Apply payments in a transaction that records provider reconciliation, version/freshness decision, subscription state and entitlement changes. Keep ingress key retention at least as long as the provider replay horizon, subject to approved policy.
- Initial policy proposals for review are 30 days for unconverted widget payloads and application logs, 90 days for short-lived operational artifacts such as raw webhook payload copies and temporary PDF files, and 12 months for minimised access and change audit events. Confirm quotes, consent evidence, payments, legal holds and backup expiry with advisers before launch.
- Provide tenant export and staged deletion with immediate access revocation, private object collection, dependent-row purge or approved anonymisation, and backups that expire on a defined schedule. Preserve historical quote snapshots during normal edits and customer archival. Handle personal-data erasure against frozen snapshots in a documented, reviewed workflow. Export and deletion jobs record completion and bounded failures without duplicating customer payloads.

## Backup and migrations

Test fresh migrations and upgrades on synthetic fixtures. Use expand, backfill, switch, contract when deployments overlap, and roll the app back before any incompatible schema change. Prefer a forward repair for applied data migrations; test restoration before destructive changes. Back up PostgreSQL separately from stored file bytes and verify both by restoring into an isolated project. Public links and outbound integrations stay disabled in restored environments until explicitly reconfigured. Initial beta recovery objectives are RPO ≤24 hours and RTO ≤8 hours, subject to an actual restore drill. [Supabase backup coverage](https://supabase.com/docs/guides/platform/backups)
