# Tenant isolation policies

Use authenticated membership verified against current database rows. Treat the active organisation in cookies, URLs or profile preferences as a selection hint. Enable RLS and revoke unnecessary grants for every table exposed by the Data API. Use distinct select/insert/update/delete rules and apply both read visibility and write checks. Enforce composite foreign keys alongside policies. [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security)

| Resource | Read policy | Mutation policy |
| --- | --- | --- |
| Profile | Self, or scoped directory projection | Self for display preferences |
| Organisation | Active member | Owner/admin via commands |
| Membership | Self or permitted staff listing | Owner/admin invitation, role change, revocation through audited functions and owner-preservation rule |
| Calculator definitions | Published public projection served by app | Deployment-owned immutable version registration |
| Customers/services/quotes/saved calculations | Active membership and resource capability | Authorized editor through validated commands; reserved state changes through transactional lifecycle commands |
| Rate cards and internal costs | Active membership plus financial capability | Authorized financial role |
| Leads/jobs/widgets | Active membership plus feature capability | Editor or manager with server-enforced entitlement when applicable |
| Quote versions, history and private file artifacts | Active member with quote read permission | Append-only workflow; worker handles object write; erasure runs in a vetted maintenance path |
| Share links and anonymous widgets | Dedicated scoped service and published customer projection | Dedicated endpoints, no direct anonymous grants on tenant tables |
| Billing/usage | Billing owner or appropriate member through scoped projections | Verified webhook, reconciliation or quota service |
| Audit and notifications | Scoped minimal access by role | Append/worker-owned, controlled retention functions |

Use catalog verification for role grants and RLS in CI. A policy helper may have elevated function rights only where needed to avoid recursive membership evaluation. Restrict its schema exposure, fix search path, qualify identifiers, revoke public execute, and test only the intended callers. The regular web process uses a caller-context client. Privileged jobs and webhook ingestion have narrowly scoped server credentials and dedicated code paths. Private storage keys include a tenant-owned prefix, with object metadata bound to the database resource and signed downloads short-lived. [Supabase Storage access control](https://supabase.com/docs/guides/storage/security/access-control)

## Isolation fixtures

Seed an anonymous visitor, two organisations, owner and editor in org A, owner in org B, a dual member, revoked user, jobs and private files. Test all operations through SQL policies and through the application interfaces. Include cross-tenant select, guessed ID fetch, insert with foreign-tenant parent, re-parenting, stale membership, concurrent last-owner removal, unauthorized quote state changes, storage prefix guessing, wrong-version public acceptance, replayed events and tenant cache mix-ups. Verify ordinary positive paths and server-context propagation so negative tests do not pass just because a route is broken.
