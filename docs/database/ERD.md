# Entity relationship diagram

Every tenant entity below belongs to an organisation, even where the line is omitted for readability. Composite tenant foreign keys constrain relationships across records. Webhook ingress may initially lack a tenant. The [schema](SCHEMA.md) defines keys, constraints and indexes.

```mermaid
erDiagram
  profiles ||--o{ organisation_members : joins
  organisations ||--|{ organisation_members : has
  organisations ||--o{ customers : owns
  organisations ||--o{ services : offers
  organisations ||--o{ rate_cards : sets
  services o|--o{ rate_cards : informs
  organisations ||--o{ saved_calculations : saves
  calculator_versions ||--o{ saved_calculations : evaluates
  organisations ||--o{ quotes : issues
  customers o|--o{ quotes : receives
  saved_calculations o|--o{ quotes : seeds
  quotes ||--o{ quote_items : drafts
  services o|--o{ quote_items : suggests
  quotes ||--o{ quote_versions : freezes
  quotes ||--o{ quote_events : records
  quote_versions o|--o{ quote_events : scopes
  quote_versions ||--o{ quote_share_links : exposes
  quote_versions o|--o{ jobs : estimates
  organisations ||--o{ jobs : tracks
  jobs ||--o{ actual_job_costs : incurs
  organisations ||--o{ widgets : publishes
  rate_cards o|--o{ widgets : prices
  widgets ||--o{ widget_submissions : captures
  widget_submissions o|--o| leads : produces
  organisations ||--o{ leads : manages
  customers o|--o{ leads : links
  organisations ||--o{ subscriptions : purchases
  organisations ||--o{ entitlements : receives
  entitlements ||--o{ usage_records : meters
  organisations o|--o{ webhook_events : resolves
  organisations ||--o{ notifications : schedules
  organisations ||--o{ audit_logs : audits
```
