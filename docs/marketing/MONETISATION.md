# Monetisation and merchant evaluation

All subscriptions and quotas below are hypotheses in USD. Show the complete free result and a usable quote before requesting any paid commitment. Revisit annual discounts and quota values after beta data.

| Tier | Monthly hypothesis | Entitlement boundary | Candidate quota |
| --- | ---: | --- | --- |
| Free | $0 | Public calculators, basic quote exports, small saved document allowance when accounts ship | 5 saved quotes |
| Starter | $12 | Workspace, customer records, saved quotations and basic branding | 100 active saved quotes |
| Pro | $29 | Advanced quotations, custom branding, one embed, lead inbox and profitability insights | 1 widget and 500 lead submissions per month |
| Business | $59 | Team seats, richer analytics, automation and higher widget/usage limits | 5 seats, 5 widgets and 2,000 lead submissions per month |

Annual billing is a later experiment. Premium widget capacity, white label, API access, additional team seats and disclosed affiliate partnerships require observed demand. Public display ads stay disabled pending approval. If approved, load only on eligible public content after relevant consent, reserve space to prevent layout shifts, keep ads away from calculator controls, and exclude dashboards and customer quotations.

## India onboarding and recurring international payments

| Provider | Published evidence | Founder-specific launch gate |
| --- | --- | --- |
| Paddle | Publishes supplier-country restrictions and merchant-of-record pricing. India is not listed among blocked supplier countries. This makes it a sensible first candidate for a SaaS subscription review. [Supplier eligibility](https://www.paddle.com/help/start/intro-to-paddle/which-countries-are-supported-by-paddle), [pricing](https://www.paddle.com/pricing) | Confirm the exact founder entity, product approval, bank settlement, dispute/refund terms, regional currencies and statement/tax treatment with Paddle and an accountant. |
| Razorpay | Documents international acceptance for eligible registered businesses and a separate Subscriptions offering. [International payments](https://razorpay.com/docs/payments/international-payments), [Subscriptions](https://razorpay.com/docs/payments/subscriptions) | Confirm overseas recurring card charges, mandate requirements, supported settlement/transaction currencies, FX and your required invoice/export workflow in writing. |
| Stripe India | Stripe lists India in preview and marks new Indian accounts invite-only. Stripe documents international onboarding for active Indian accounts with product and business requirements. [Global availability](https://stripe.com/in/global), [accepting international payments](https://docs.stripe.com/india-accept-international-payments) | Verify invitation or active eligibility, correct business category and export/FX requirements. Choose only after approval for this entity and payment flow. |
| Lemon Squeezy | Publishes supported payout countries and methods. [Supported countries](https://docs.lemonsqueezy.com/help/getting-started/supported-countries) | Confirm current payout rail, onboarding availability for the Indian entity and supported product/refund workflow. |

Keep entitlement checks and quota enforcement in the server domain. Billing adapters translate provider events into internal states. Preserve unique delivery IDs, validate webhook signatures with the provider library, reconcile out-of-order delivery, make transitions idempotent and audit administrative changes. Define checkout, pending activation, trial/active, renewal, plan changes, cancellation timing, grace, failure and refund behavior before going live. Use sandbox checkout first and seek explicit production approval. See [cost model](../operations/COST_MODEL.md) for MRR, ARR, unit economics and scenarios.
