# Deployment plan

## Environments

- Local runs with pnpm and synthetic data. Start local Supabase via Docker when persistence arrives. Keep `.env.local` outside Git and add documented nonsecret defaults to `.env.example` when variables are introduced.
- PR checks run against ephemeral test fixtures. Previews use isolated staging configuration and synthetic data. Enable preview auth or access controls for private flows.
- Staging mirrors production roles, migrations and billing/email sandboxes. Production uses separate provider projects, environment variables, restricted actions and approved budget. Configure distinct Supabase, payment webhook, email, analytics and monitoring credentials.

## Release and recovery

1. Review checks, staging evidence, auth redirects and cookie settings. Verify database backup and sign-off on schema compatibility.
2. Apply additive migrations under a restricted deployment identity; separate backfills and destructive cleanup into later releases. Avoid writing staging credentials into production jobs.
3. Release the reviewed revision, check readiness and public/private smoke flows, and track error rates and queue delays against the release.
4. Revert the application release if needed and maintain backward-compatible schema through rollback. Prefer a forward fix for applied schema changes. Recover from database loss to an isolated project first, validate integrity and tenant access, then plan cutover and account for writes since the restore point.
5. Before beta, exercise a recovery drill. Proposed starting recovery objectives are RPO 24 hours and RTO 8 hours, contingent on the selected backup tier and measured restoration.

CI starts with `contents: read`, reviewed external action commit SHAs and frozen pnpm. Use separate workflows/permissions for approved releases. [GitHub Actions hardening](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions)
