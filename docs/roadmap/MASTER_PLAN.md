# Implementation plan

## Product decision

Start with a US residential-cleaning pricing workflow. Let owners account for burdened labour, supplies, travel and overhead, see how a proposed price protects margin, then carry the price into a customer-ready PDF. Keep dials editable. Default currency is USD, with currency and unit support in the shared domain. Use manual tax inputs and avoid local-price claims without data.

Feature priorities and evidence are in the [PRD](../product/PRD.md), [feature matrix](../product/FEATURE_MATRIX.md), [competitive research](../product/COMPETITOR_RESEARCH.md) and [validation plan](../product/VALIDATION_PLAN.md). The initial monetisation thesis is paid recurring value from reusable records and workflows after free tools demonstrate value.

## Sequencing

```mermaid
flowchart LR
  Plan["0 Plan approval"] --> Foundation["1 Foundation"]
  Foundation --> Money["2 Calculation engine"]
  Money --> Tools["3 Public calculators"]
  Tools --> PDF["4 Quote PDF and early MVP"]
  Foundation --> Auth["5 Organisations"]
  PDF --> Gate["MVP feedback"]
  Auth --> Workspace["6 Workspace"]
  Gate --> Workspace
  Workspace --> Share["7 Quote lifecycle"]
  Workspace --> Widget["8 Widgets and leads"]
  Workspace --> Billing["9 Billing"]
  Share --> Reports["10 Reporting"]
  Gate --> SEO["11 SEO expansion"]
  Widget --> Readiness["12 Release readiness"]
  Billing --> Readiness
  Reports --> Readiness
  SEO --> Readiness
  Readiness --> Beta["13 Controlled beta"]
```

Critical path for early MVP is approval → foundation → calculation engine → three tools → quote PDF. Estimate **20–34 engineering days after plan approval**. The sequential plan through controlled beta totals **76–132 engineering days including planning**, before calendar time for recruitment, provider review and pilot observation. Treat ranges as sizing assumptions. Re-estimate after the foundation and early MVP.

## Gates

- Approve the product plan before opening feature work. The first implementation PR should pin the toolchain, add a runnable shell and CI, and establish a responsive design baseline.
- Use early MVP feedback to decide whether saved quotes, repeat pricing or secure sharing is the first paid value. Release sharing, widgets, billing and wider SEO in stages.
- Verify international merchant onboarding before selecting a payment provider. Obtain authorisation for production services and external launch activity.
- See the [milestone tracker](MILESTONES.md), [backlog](BACKLOG.md) and [status](STATUS.md) for ownership and open work.
