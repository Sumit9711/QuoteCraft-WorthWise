# Infrastructure and unit economics

USD per month unless stated. Estimates are budgeting assumptions. Prices exclude taxes, founder labour, legal review and one-time expenses. Start local at $0 incremental hosting cost. Reference budget for a commercial deployment is $20 Vercel Pro and $25 Supabase Pro before usage and add-ons. Price and retention tiers must be rechecked before purchase. [Vercel pricing](https://vercel.com/pricing) · [Supabase pricing](https://supabase.com/pricing) · [Resend pricing](https://resend.com/pricing) · [PostHog pricing](https://posthog.com/pricing) · [Sentry pricing](https://sentry.io/pricing/)

## Capacity estimates

Use the [scalability model](../architecture/SCALABILITY.md) for traffic, database and storage assumptions. The base case models 24 dynamic requests per MAU per month, a fivefold burst over the busiest daily window, and 12 months of steady PDF growth. Public page CDN hits are budgeted separately. These estimates assume client-side anonymous calculation and mostly static public content.

| MAU | Origin req/mo | Peak req/s | Peak DB operations/s | PDF storage after 12 months | Fixed and usage budget |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 24,000 | 0.11 | 0.07 | 240 MB | $45–$90 |
| 10,000 | 240,000 | 1.11 | 0.67 | 2.4 GB | $60–$200 |
| 100,000 | 2,400,000 | 11.1 | 6.7 | 24 GB | $150–$750 |
| 1,000,000 | 24,000,000 | 111.1 | 66.7 | 240 GB | $800–$4,000 |

Storage excludes metadata, originals, prior versions and backups. Budgets include headroom for compute, egress, email, telemetry and backups. Load-test a representative workload before raising capacity claims. Traffic spikes, costly dynamic renders or large session recordings can shift results.

## Scenarios at 10,000 MAU

Assumed fee 5% + $0.50 per payer per month, rounded for modelling. CAC assumes acquisition spend divided by acquired payers. Payer count is a steady-state snapshot. Advertising is disabled in the operating plan. The RPM column is a conditional scenario based on 15,000 eligible pageviews per month at 100% monetisation.

| Assumption / result | Pessimistic | Expected | Optimistic |
| --- | ---: | ---: | ---: |
| Paid conversion / payers | 0.5% / 50 | 2% / 200 | 4% / 400 |
| Blended ARPU | $12 | $20 | $26 |
| Monthly churn | 10% | 5% | 3% |
| CAC | $90 | $55 | $35 |
| MRR / run-rate ARR | $600 / $7,200 | $4,000 / $48,000 | $10,400 / $124,800 |
| Payment fees | $55 | $300 | $720 |
| Variable delivery ($0.40 per payer) | $20 | $80 | $160 |
| Fixed infrastructure budget | $90 | $130 | $200 |
| Contribution before acquisition | $435 | $3,490 | $9,320 |
| Gross margin | 72.5% | 87.3% | 89.6% |
| Contribution LTV before fixed costs | $105 | $362 | $793 |
| Break-even payers before acquisition | 9 | 8 | 9 |
| Hypothetical ad RPM / monthly revenue | $2 / $30 | $6 / $90 | $12 / $180 |

Per-payer monthly contribution equals ARPU less payment and variable delivery costs. Contribution LTV divides that amount by monthly churn under a constant churn assumption. Break-even rounds fixed infrastructure divided by per-payer contribution up. Initial operating decisions should rely on actual churn, payment costs and support time from pilots.
