# Scalability and performance

## Budgets and evidence

Measure LCP at or below 2.5s, INP at or below 200ms and CLS at or below 0.1 at the 75th percentile by route class and device once field data is sufficient. Before that, use repeatable mobile lab profiles and actual browser journeys. Use Lighthouse Performance 90+, Accessibility 95+, SEO 95+ and Best Practices 95+ on representative public pages. Accessibility audits still require manual keyboard and assistive technology checks. [Core Web Vitals guidance](https://web.dev/articles/vitals)

Prerender useful public calculator content and hydrate the form only. Keep PDF, charts, analytics and ads outside the first interaction. Limit font axes or use a system fallback, reserve image dimensions, and trace public-vs-private route latency. Cache public content by locale and published content revision. Keep auth/session, quotes, shares and personalized responses private and non-cacheable. Audit previews, response headers and cache behavior with two distinct test accounts. [Supabase SSR caching considerations](https://supabase.com/docs/guides/auth/server-side/advanced-guide)

## Planning scenarios

The estimates below are capacity inputs. Assume three sessions per MAU/month, eight dynamic requests per session, 40% of traffic in the busiest 4 hours/day, and a fivefold burst over that busy period. Compute peak dynamic RPS as MAU × 24 × .4 ÷ (30 × 14,400) × 5. Assume two seconds average in-flight time for a conservative load-test concurrency target, 30% of dynamic requests touch the DB, two SQL statements per touching request, 3 KB persistent structured data and 20 KB retained PDF data added per MAU per month. Static CDN traffic and storage replica/backup multipliers are separate.

| MAU | Dynamic requests/mo | Peak RPS | In-flight target | Peak SQL statements/s | Added DB + PDF/mo | Planning action |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| 1,000 | 24,000 | 0.11 | 1 | 0.07 | 3 + 20 MB | Single app and database, target low spend |
| 10,000 | 240,000 | 1.11 | 3 | 0.67 | 30 + 200 MB | Review connection pool and provider quotas |
| 100,000 | 2.4 million | 11.1 | 23 | 6.7 | 300 MB + 2 GB | Verify database indexes, egress and queue backlog |
| 1 million | 24 million | 111.1 | 223 | 66.7 | 3 + 20 GB | Load test mix and bursts, budget capacity, consider workload separation after measurement |

Validate requests per session, reads versus writes, PDF generation requests, exports, abuse, retention and peak-to-average ratio with first-party telemetry. Published HTML and asset requests can fall outside the dynamic model. Treat MAU tiers as scenarios, never as supported capacity claims. See [cost model](../operations/COST_MODEL.md).

## Scaling and recovery

- Stay stateless above Postgres, shared storage, and durable job state. Paginate customer lists and quote timelines. Check query plans with production-like synthetic data and bound per-tenant report time windows.
- Start with queued email, PDF renders and exports only as their runtime or retry requirements justify it. Use deduplication keys, backoff, attempt limits, observability, replay and dead-letter handling. Apply per-tenant limits before scheduling expensive work.
- Use gradual rollouts and track p95 route latency, DB pool wait, DB CPU, queue age, PDF error rates, staleness of entitlement reconciliation, and provider egress. Add replicas or cache only after measurement, accounting for replica lag in write-adjacent reads.
- Use k6 against an authorized local or staging environment with representative payloads and fixtures. Record environment, arrival rates, dataset, p95, error rate, saturation and recovery from a controlled provider slowdown.
