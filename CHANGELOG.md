# Changelog

## Unreleased

- Preserved the original brief and added the product plan, architecture, research, agent instructions and milestone tracker.
- Started the Next.js application shell, three anonymous calculators, exact-decimal pricing rules and a browser-print quote builder.
- Added the Next.js ESLint configuration and a Playwright calculator-to-quote print/PDF test.
- Ran Playwright against the production server on an explicit local host and verified hydration, quote draft transfer, customer-safe preview, print invocation and PDF output.
- Added the pnpm lockfile after local installation, typed the pricing result, moved quote draft hydration to an SSR-safe external store, and scoped Vitest to unit tests.
