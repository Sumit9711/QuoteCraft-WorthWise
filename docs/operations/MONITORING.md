# Monitoring and incident response

| Signal | Beta target or trigger | Response |
| --- | --- | --- |
| Public calculator availability | Proposed 99.5% monthly; alert on repeated failed probes | Check CDN, latest release and origin separately |
| Quote generation | Investigate elevated failures or sustained p95 over 3 s on agreed fixtures | Inspect document size limits and renderer capacity |
| Auth and private API | Alert on error-rate spike or isolation incident | Disable affected route if needed, preserve audit metadata and assess scope |
| Webhook lag and failed jobs | Investigate oldest unprocessed event beyond 5 min | Verify delivery, retry safely and reconcile provider state |
| Spend and database | Monitor spend and storage, query latency, connections and backup age | Open investigation before increasing quotas |
| Core Web Vitals | Track mobile p75 once enough observations exist | Identify slow routes and compare recent releases |

Add redacted Sentry errors, correlation IDs and structured counts by request class. Keep customer names, addresses, tokens, calculation inputs and PDFs out of logs. Expose a limited liveness endpoint, with deeper checks restricted. Establish on-call ownership, classify impact, halt harmful traffic or roll back, track recovery and write a blameless incident review. Route breach notice timing and legal reporting through counsel.
