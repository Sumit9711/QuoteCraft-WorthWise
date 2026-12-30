# User journeys

```mermaid
flowchart LR
    Search[Search for cleaning prices] --> Calc[Enter job costs]
    Calc --> Result[Review price and profit]
    Result --> Quote[Prepare estimate]
    Quote --> PDF[Print or download PDF]
    PDF --> Account[Optional account later]
    Account --> History[Reuse customers and quotes]
    History --> Plan[Upgrade when subscription solves recurring work]
```

| Journey | Success | Recovery |
| --- | --- | --- |
| First cleaning estimate | Users see what to charge and can identify the biggest cost driver | Keep valid inputs during errors and explain units, margin boundaries and incomplete fields |
| Quote handoff | Users edit prices, see a short customer-ready document and export | Preserve the in-session draft and offer print if the export fails |
| Repeat jobs | Organisation member retrieves customer, identifies current quote version and duplicates with current or selected assumptions | Use a draft copy and require deliberate re-send after edits |
| Shared quote response | Recipient reviews one published revision and records an approval, rejection or change request | Show an expired/revoked state and a contact instruction without private quote data |
| Website lead | Customer sees an estimated range and can request a booking after reviewing consent | Show retry without duplicate submission or an alternate contact path |
| Subscription | Owner can choose a tier, finish checkout, manage renewal and recover from payment failure | Keep billing status legible, provide self-service recovery and enforce entitlements consistently |
