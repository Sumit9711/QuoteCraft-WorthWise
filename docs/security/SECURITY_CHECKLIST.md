# Security release checklist

Status at planning is pending implementation and evidence. Record links to tests, reviewed configuration and browser results in each milestone PR. Use [the threat model](THREAT_MODEL.md) to update scope and owners.

## Before MVP pilot

- [ ] Verify applicable ASVS controls and required browser security headers on the actual preview and production systems.
- [ ] Validate bounded inputs, monetary rounding and quote migrations/format versions with Vitest fixtures. Render all quote text safely and confirm the downloaded PDF contains only the customer-safe fields.
- [ ] Inspect requests made during anonymous calculator and PDF flows. Keep contact details and pricing inputs out of analytics, logging and query strings. Show when a local draft is saved and how to clear it.
- [ ] Verify privacy disclosures and vendor configuration for any enabled analytics, crash reporting or hosted preview.
- [ ] Require scoped CI permissions, exact dependency lockfile, reviewed action revisions and secret checks. Verify environment separation and no unconfigured paid resources.

## Before authenticated beta

- [ ] Test Auth SSR cookie and refresh behavior, verified session claims, login throttling, redirect allowlists, origin/CSRF handling, access revocation, sensitive action re-authentication and safe errors.
- [ ] Run PostgreSQL tenant/grant/RLS tests using user-context credentials with valid same-org cases and negative cross-org cases. Verify that private files, dashboard responses and any authenticated PDFs cannot leak via caches.
- [ ] Check server role selection for every repository entry point. Audit privileged operations and scan built client output for service-role credentials. Use strict schemas, query parameters, resource limits and append-only audit events with redaction.
- [ ] Verify export authorization and signed links, account and tenant deletion, object cleanup, data rights requests, retention jobs, backups and restoration into an isolated environment.
- [ ] Confirm incident contact, on-call ownership, alert destinations, remediation and credential rotation steps.

## At later feature gates

- [ ] Exercise share link revocation, expiry, version binding, replays, no-referrer and noindex directives, concurrent accept and decline, and immutable customer snapshots.
- [ ] Check embed frame allowlists, quotas, consent disclosure/evidence, lead spam controls and hidden business cost fields.
- [ ] Prove delivery and webhook idempotency, order-independent reconciliation, expired pricing entitlements, server quota races, failed payment recovery and retry limits with provider sandbox events.
- [ ] Review reporting filters, access scopes and data exports for confidential business statistics. Limit telemetry fields and vendor scopes in any later integration.
- [ ] Document adviser-reviewed operating requirements for international privacy, tracking preferences, taxes, payment eligibility and production agreements.
