# Controlled P0 validation · December 12, 2026

This addendum supersedes the open CSV correction in the Phase 1 baseline. The local Web2.0 change on top of 6e90307 normalizes header keys only for lookup and rejects blank or repeated column names before upload. It preserves original file data, required email values, consent handling, API behavior and the 18-column export. No deployment or live service validation occurred.

## Results by risk

| Brief | Local evidence | Remaining gate |
|---|---|---|
| 5.1 Questions | Rendered enabled and required toggles passed in both directions. Public form helpers, reporting identity and intake checks passed. | Save, reload through cache, verify history and complete test checkout. |
| 5.2 Uploads | Sponsor logo editor and campaign image readiness suites passed. | Profile logo replacement, timeouts, storage permissions, CDN and recovery across channels. |
| 5.3–4 Navigation | Campaign context, organization switching and download tests passed. | Confirm public return paths, QR versus view and link fallback in a fresh browser. |
| 5.5 Publication | Guided private save, expert navigation and single draft creation checks passed. Two assertions in campaign-remediation.spec.ts failed. | Reproduce supported and legacy edits, anonymous visibility and recurring preservation before release. |
| 5.6 Import | All 15 CSV tests passed including eight new cases. Import status suite and 52 offline backend checks passed. | Verify signed-in upload, 18 and 21 column files, corrections and plan limits together. Bennett’s original file was unavailable. |
| 5.7 Sessions | Mocked stage-configured auth suites passed, including expiry, restoration, stale 401 and manual logout. | Measure an actively used session past ten minutes and actual token expiry. No refresh policy changed. |
| 5.8 Banking | Selected account, cancellation, failed load and same-organization token attachment passed with doubles. | Independently verify role enforcement, foreign account denial and destination routing. |
| 8.8 Fees | The isolated matching-library run passed the sponsorship quote, checkout, safety, recovery and capture boundary fixtures. | No fee, refund, receipt or payout reconciliation sign-off. |

## Reproduction and limits

- Web2.0 Angular unit tests used scoped tsconfig includes and NewWeb:build:stage locally. The 14 suites covering CSV, import status, auth, campaign downloads and image readiness, bank, sponsor logo and intake workflow/form/intervals passed 205 tests. A second run with Syncfusion dependencies inlined covered campaign context, question toggles and campaign remediation. 49 passed and 2 failed. Three unhandled Angular router errors referenced a missing campaign route in the fixture. Both repository UI and component checks passed.
- The first broad compilation hit unrelated reporting and promo-code spec type errors. Default development auth fixtures expected an absolute DEV URL instead of the local proxy. Stage build settings removed that mismatch. The focused results do not certify a full workspace build.
- Campaign edit maps the fixture’s tiered model to null. isGivingModel accepts one_time, recurring and both. Confirm whether historical data includes tiered before changing the contract. The short-link test reuses the newly created page for its second save. The ID now selects the edit branch, which returns before URL replacement. Retest fallback with a new instance. No campaign implementation or expectations were changed.
- Intake2.0 be38ccb ran 21 passing Vitest checks for additional information, intervals and frequency links directly after the Angular stylesheet build encountered a Bootstrap icon asset error. No browser rendering claim.
- CRM ContactImportChecks passed 52 using in-memory storage. QRCode AdditionalInformationIdentity passed 9 identity/privacy and 6 authorization checks. The mapping fixtures passed 25. PlatformLibrary ebb5710f passed 19 CampaignIntakeChecks, 21 AdditionalInformationChecks and 51 DonationIntervalChecks. These results cover separate contracts, not a connected checkout.
- PlatformPaymentAPI 88c195b with the default PlatformLibrary db36cc3a failed to compile at OneTimePay.cs:1304 because DonationSelectionValidation was unavailable. A separate code snapshot paired payment with PlatformLibrary ebb5710f and PlatformProcessorLibrary e0609e45 for a compatibility check. Verify the actual release dependency versions before promotion.

Keep the live review on hold pending these gates. No cloud or processor settings changed, no communications sent and no real payments attempted.
