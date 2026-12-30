# QuoteCraft + WorthWise

QuoteCraft + WorthWise helps residential cleaning businesses calculate a profitable service price and turn it into a customer-ready quote. The first audience is independent cleaners and small residential cleaning teams in the United States. The working brand is temporary.

The product plan was approved. An initial anonymous calculator and quote implementation is in progress. Start with the [roadmap](docs/roadmap/MASTER_PLAN.md), [product brief](docs/product/PRD.md), [architecture](docs/architecture/SYSTEM_DESIGN.md) and [status](docs/roadmap/STATUS.md). The original [project brief](Begin.txt) is preserved.

When dependencies are available, run `pnpm install`, `pnpm dev`, `pnpm lint`, `pnpm test`, `pnpm typecheck`, `pnpm build` and `pnpm test:e2e`. Run the build before Playwright: the browser test starts the production server with `next start`. The pricing tool is at `/calculators/house-cleaning-pricing`; it transfers a customer-safe service description and price to `/quote-generator`. The quote page prints through the browser's Save as PDF workflow.

Run `node scripts/verify-skills.mjs` to verify the local skill registry. See [agent instructions](AGENTS.md) and the [handoff](docs/agents/HANDOFF.md) for environment checks and continuation.
