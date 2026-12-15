# Growth → Optimization

Implemented locally on 2026-11-08. No deployment or infrastructure creation was performed. A read-only check confirmed `DonationOptimizationEnabled=false` and `DonationPolicyServingEnabled=false` for dev and prod; see `readiness-metadata.json`.

## What is built

- Platform-only Growth tile and `/growth/optimization` module in Web2.0. Existing Marketing, Referrals, Operations and donation flows remain in place.
- Authenticated read-only dashboard with organization lookup, optional campaign/General Fund ID, 24-hour/7-day/30-day windows, source/device/browser and source-by-device tables.
- Session, observed exposure, checkout-start and payment-link counts. Fee choice counts, known-choice denominators, selection percentages and explicit unknown/ambiguous records.
- Live runway switch display, loading/empty/error states, cancellation on context changes, and stale-response validation. No controls to enable optimization, write configuration, publish policy, or modify donations.
- A separate Lambda project at `E:/GiveAnywhere/Platform/PlatformDonationOptimizationAPI/MeasurementDashboard`. Proposed function `scanpay_get_donation_measurement_dashboard`; API contract `GET /operations/measurement-dashboard`.
- Aggregate output excludes receipts, session identifiers, donor identity, UTM text and webhook payloads. Server Platform Account authorization and alias-derived runway scope are mandatory.

## Validation

- 28 synthetic backend checks passed: grouping, tenant/runway isolation, bounded windows, repeated/ambiguous fee choices, missing context, access policy and aggregate-only output.
- 40 frontend and adjacent Growth guard/application shell tests passed across six suites: report validation, read-only transport, cancellation/revocation, module routing and existing shell behavior.
- Development, hosted stage, and production frontend configurations built locally. Existing CommonJS dependency warnings remain; no new compilation failures.
- Shared UI, component-file and Angular control-flow validators passed.
- Built stage/prod pages checked in a headless browser at 1440px and 390px with all external/API requests intercepted. Report rendering, internal grid scrolling, no outer horizontal overflow, and removal of stale totals after errors passed. Screenshots and JSON evidence are under `visual/dev` and `visual/prod`. Their numbers are synthetic, not live results.

## Limits and next approval

This dashboard reports observations, not settled financial outcomes, unique people, causal uplift, or amount elasticity. It does not claim that a payment link is a successful gift. Paid fee coverage and net proceeds still require the verified financial reporting path.

The existing table has no reporting index. Reads have a 20,000 scanned-row ceiling and 12-second deadline; incomplete reads fail instead of emitting partial metrics. The read-only metadata check returned an approximate table count of 9, but metadata is eventually updated and is not a live completeness check. At larger scale, an indexed/aggregate reporting source needs separate design and infrastructure approval.

See `DEPLOYMENT-REVIEW.md` and `read-policy.pending.json` for the proposed additive resources. Live API authorization, capacity, and end-to-end report accuracy must be verified after an approved dev deployment before requesting prod publication. Existing collector, payment and webhook Lambdas do not need rebuilding for this module.
