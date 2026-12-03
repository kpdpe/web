# Additional Donation Information reporting — 19 November 2026

The existing campaign report now loads all cursor pages sequentially, preserves completed batches on failure, retries the failed page, rejects foreign campaign/organization rows, and cancels stale campaign/session requests. Export stays disabled until loading completes. Campaigns without saved answers show an empty state without export controls.

Donor identity is the first column, followed by transaction, amount, organization-local date, payment status, and View Answers. Search covers every loaded answer-bearing donation, before grid pagination. During partial loading, the UI explicitly says results cover loaded records so far. There is no existing server-side search contract for this endpoint.

The response drawer includes donor context and a copy action for the complete transaction ID. Mobile shows donor identity, payment status, and View Answers in the primary cell. The existing CSV columns and answer serialization remain unchanged.

## API deployment

- Function: `scanpay_get_campaign_intake_responses`, AWS account `145505076425`, `us-east-1`.
- `gany_dev` and `gany_prod` now point to version **4** (previously **3**).
- Package SHA256: `GxkWkIBBPzebb25JR9DD2a6IL77qsheSqBvzFe3R0eM=`.
- Existing GET routes, Cognito authorizer, campaign/organization/runway checks, and Lambda configuration remain in place.
- Both public routes return 401 without authentication; both OPTIONS routes return 200 and allow `X-Authorization-SP`.
- Existing saved GivingRecord, PaymentInfo, and OneTimePayRequest snapshots supply additive donor fields without per-row API requests. Recognized privacy flags and legacy anonymous names suppress identity; malformed snapshots suppress identity without mislabeling the donation anonymous.
- No payment processing, donation persistence, or CSV schema changes.
- Rollback: point the affected alias back to version 3; the UI tolerates missing additive donor fields.

## Validation and limits

- 69 Angular reporting/helper/workflow/theme tests pass, including pagination, retry, cancellation, organization isolation, a 2,500-record dataset, donor fallbacks, privacy, search, and CSV compatibility.
- Nine backend identity/privacy checks pass; the reporting Lambda publishes successfully.
- Shared UI and component-file checks pass.
- Signed-in local app successfully loads the real DEV report; checked campaigns have no saved answers. Filled rows, donor search, details, copy, export, and mobile overflow are tested separately with synthetic records in an isolated preview.
- DEV and PROD UI builds now pass at 3.30 MB, below the unchanged 3.40 MB production budget. The unchanged rich-text theme is loaded only when an editor renders, ahead of platform overrides. Both hosted entry pages and ten assets per environment were verified by SHA256 after deployment; CloudFront invalidations completed.
- New server-side CSV job/storage infrastructure is deferred. This release reuses the existing paginated endpoint and client-side CSV schema; very large exports still require browser memory for the loaded dataset.

## Hosted UI release and campaign eligibility

- DEV: https://stage.gogiveanywhere.com, bucket gogiveanywhere2.com, distribution EYXLHZQDOM7BL; main-G67GALJ7.js.
- PROD: https://gogiveanywhere.com, bucket gogiveanywhere1.com, distribution E3293012YDHW2L; main-P627CH3O.js.
- Shared stylesheet: styles-X7ONYQ75.css. Old hashed assets were retained and index.html was published last with no-cache.
- DEV invalidation: I4EK3G6HOR7GUKE0ON6YDV3KU2; PROD invalidation: I1WA5O4HR3NE6I6B41311AZRU3. Both completed.
- scanpay_get_organization_campaigns gany_dev and gany_prod now use version 24 (previous version 22). Package SHA256: b2TpB2sUB2YQwjF1VoQ3UDiFYrwEsVQpFg5W11Kgleo=.
- The existing campaign list now includes has_additional_information, derived in batched settings reads. It requires enabled additional information with at least one question, matching organization, and the owning campaign's environment. Legacy settings without Runway are accepted only under those owner/campaign checks; a conflicting explicit Runway is rejected.
- The additional-information dropdown alone filters on this flag; other report campaign selectors retain their full lists. An excluded default cannot trigger a load. The real DEV organization's eligible options were verified as General Fund and Rebuild Flooded Homes.
- Hosted reporting deep links correctly require sign-in. Authenticated DEV/API behavior was checked; no authenticated production donor report was exported during this release.
