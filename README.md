# QuoteCraft + WorthWise

**Price the job with confidence. Send a quote your customer can understand.**

QuoteCraft + WorthWise is an early-stage pricing and quotation app for service businesses, starting with US residential cleaners. The first workflow works without an account: calculate a cleaning price, review the margin, and turn the result into a printable customer quote.

## What works today

- **Cleaning price calculator:** factor in labor, supplies, travel, equipment, overhead, margin, discounts, and optional tax.
- **Quick calculators:** estimate labor cost or job profit separately.
- **Customer quote:** carry the service description and customer price into an editable quote. Internal costs and margins stay out of the customer preview.
- **Print or save as PDF:** use the browser's print dialog for a customer copy. Draft data stays in the browser session.

This is an MVP in progress. Accounts, saved records, sharing, billing, and reporting are planned work.

## Run locally

Requires Node.js 20.9 or newer and pnpm 10.34.5.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000/calculators/house-cleaning-pricing`. The quote builder is at `/quote-generator`.

## Verify

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm test:e2e
```

Build before running Playwright. Its web server uses `next start` on `127.0.0.1:3000` so the browser test exercises the production build. The test covers the calculator-to-quote handoff, customer-safe preview, print invocation, print layout, and PDF output.

## Project notes

The [roadmap](docs/roadmap/MASTER_PLAN.md), [product brief](docs/product/PRD.md), [architecture](docs/architecture/SYSTEM_DESIGN.md), and [current status](docs/roadmap/STATUS.md) describe the approved scope and progress. The original [project brief](Begin.txt) is preserved. See [AGENTS.md](AGENTS.md) for contributor workflow and `node scripts/verify-skills.mjs` for the skill registry check.
