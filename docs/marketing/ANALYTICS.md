# Measurement plan

Use a documented event contract before integrating a provider. PostHog is a candidate. In presale user testing, manually observe tasks with consent. Prefer aggregate product reporting and disable session replay by default. Respect tracking preferences, access controls and deletion requirements.

| Funnel | Events |
| --- | --- |
| Discover and calculate | `calculator_viewed`, `calculator_started`, `calculator_completed` |
| Create and share | `quote_started`, `quote_generated`, `quote_downloaded`, `quote_sent`, `quote_accepted` |
| Account | `signup_started`, `signup_completed` |
| Widget | `widget_created`, `widget_installed`, `lead_received` |
| Billing | `checkout_started`, `subscription_started`, `subscription_cancelled` |

Emit view once per page/session boundary, start on first meaningful input, completion after first valid result, and generated when the first valid preview renders. Emit downloaded on successful handoff to download UI. For authenticated milestones use authoritative server transitions for sent, accepted, lead and subscription events. Use event identifiers to deduplicate retries. Define installed as a first successful handshake from an allowed host. Use an allowlist of public slugs, schema version, route template, source bucket, plan code and anonymized event/session ID where consent permits. Keep prices, calculation inputs, customer names, contacts, quote content, share tokens, exact URLs and uploaded files out of analytics. Billing revenue comes from restricted internal records and aggregate reports.

| Metric | Proposed definition |
| --- | --- |
| Search impressions, CTR and organic traffic | Search Console impressions/clicks/CTR and consented landing session counts |
| Calculator completion | Sessions completing a valid calculation / sessions starting one |
| Quote generation rate | Generated quote sessions / calculator completions |
| Anonymous activation | First valid result followed by quote generation or download |
| Signup conversion | Signup completed / signup started, and separately per activated session |
| Workspace activation | First saved or sent real quote within 7 days of account creation |
| Paid conversion and retention | Paid starts / activated eligible organisations. Active quote organisations and paying organisations by entry cohort |
| Churn and recurring revenue | Prior-period paid organisations lost / starting paid organisations. Monthly normalized recurring revenue and annualized run rate |
| Acquisition and revenue efficiency | Attributed eligible spend / new paying organisations. Monthly revenue / tracked qualified visitors, reported with missing attribution |

Prioritize low-risk experiments on default inputs, first-result comprehension, calculator-to-PDF handoff, workspace activation and willingness to pay. Predefine success metric, sample and decision threshold. Assess funnel conversion alongside downstream quality and opt-outs so early-stage experiments do not reward inflated clicks.
