# Page inventory

| Surface | Routes | Intent and access | Milestone |
| --- | --- | --- | --- |
| Home | `/` | Explain pricing to cleaning owners and lead to tools, public | 1–3 |
| Calculator directory and detail | `/calculators`, `/calculators/[slug]` | Three working tools, formulas, examples, related actions; public | 3 |
| Quote generator | `/quote-generator` | Anonymous editable quote, preview, print and PDF; indexable instructional shell only | 4 |
| Auth | `/login`, `/signup`, `/forgot-password`, `/reset-password` | Email/session flows; noindex | 5 |
| Workspace | `/dashboard`, `/customers`, `/quotes`, `/services`, `/settings` | Org-scoped workspace and records | 6 |
| Share | `/share/[token]` | Revocable customer access and response; noindex and no-store | 7 |
| Lead and widget | `/leads`, `/widgets`, `/embed/[id]` | Org management and restricted iframe entry; noindex | 8 |
| Plans and billing | `/pricing`, `/billing` | Public pricing and org billing | 9 |
| Reports | `/analytics` | Org estimates, actuals and quote conversion | 10 |
| Editorial | `/features`, `/industries`, `/comparisons`, `/blog`, `/guides`, `/about`, `/contact` | Public content by demand; no empty collection pages | 11 |
| Staff and policies | `/admin`, `/legal/*` | Audited admin access and reviewed public policies | Before launch |

Every route has relevant empty, loading, error, 404 and permission states. Verify metadata and previews with synthetic data.
