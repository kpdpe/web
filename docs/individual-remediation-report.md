# Individual account remediation — local status

Date: 2026-09-27. This is a partial completion report, not end-to-end certification. No backend changes, shared deployment, commit, payment, saved card, or donation mutation was performed. Earlier auth-service changes were preserved.

All application paths below are under `E:/GiveAnywhere/WebApps/Web2.0/src/app/features/individual/`.

## Sponsor Edit

- Issue: missing/discoverability of Add Team in Sponsor Edit.
- Status: existing Team implementation reused; live Sponsor Edit verification blocked by sponsorship-load failure.
- Files changed: `sponsorship-tracking.component.ts`, `.html`.
- Fix: explicit Add Team action, return to the still-open Sponsor Edit form, source-compatible campaign identifier fallback. Existing team validation, POST/PUT services, campaign scoping and refresh remain intact.
- Validation: sponsorship and sponsored-team regression tests passed. Live sponsorship list displayed “Unable to load sponsorships.” Team creation was not attempted.

## Find & Give

- Issue: Donate appears inert.
- Status: source-aligned navigation implemented; checkout opening verified after user approval.
- Files changed: `donate.component.ts`.
- Fix: reuse the API-provided QR URL and signed-in `payeraccountid`; open a separate tab like Web, falling back to the current tab if blocked. Unsafe URLs and lookup errors remain rejected visibly.
- Validation: automated QR/context/error tests passed. After user approval, General Fund opened a separate stage.givenow.gogiveanywhere.com tab displaying joe-orgtest999 and the amount/contact step. URL preserved the selected organization, General Fund campaign and signed-in payer IDs. Stopped before Continue to Payment; no amount/contact data entered and no payment attempted.

## Recurring Donation — Add

- Status: targeted selection improvements implemented; organization and campaign selection verified live, save not verified.
- Files changed: `giving-setup.form.ts`, `.spec.ts`, `individual-giving-setup.component.html`.
- Fix: search nonprofits beyond prior donation history using existing search/import/dashboard services. Organization changes clear campaign selection. Source wallet fields `brand_of_card`/`last_four` are displayed. Existing campaign ID and payer/payee request contract retained.
- Validation: selected joe-orgtest999 and General Fund in the real local UI. Automated tests cover campaign loading, request payload, validation, errors and success navigation.

## Recurring Donation — Edit/Cancel

- Status: edits implemented; partial live read verification only.
- Files changed: giving setup files; `newui-individual-recurring-donations.component.ts`, `.html`.
- Root cause found: edit setup depended on the route campaign instead of restoring the saved record's campaign. Existing icon actions were not explicitly labelled Edit/Cancel.
- Fix: saved `target_source_id` is authoritative, Update stays disabled until campaign details load, visible Edit/Cancel labels, existing DELETE contract and confirmation retained. Success feedback accompanies save return.
- Validation: eight schedules loaded. Existing quarterly $4.44 schedule restored amount/date/frequency/payment source/tip. Campaign info remained waiting during that check. No existing schedule updated or cancelled. HTTP contract tests passed.

## Pledge — Add

- Status: shared organization/campaign selection improvements implemented; save pending.
- Files changed: giving setup files; `newui-individual-pledge-donation.component.ts`, `.html`.
- Fix: reuse the existing shared Add/Edit form and Individual pledge API, add nonprofit search, hide recurring-only Frequency for pledges, display success after return.
- Validation: automated pledge creation payload and failure tests passed. No pledge created remotely.

## Pledge — Donate

- Status: columns retained and mapping corrected; populated receipt click pending.
- Files changed: `individual-pledge-history.component.ts`, `.html`.
- Donation Type implementation: actual `donation_type` from the payer-scoped transaction report; removed incorrect fallback to `target_source_type` (a target category, not a donation type).
- Tax Receipt implementation: existing actual transaction receipt URL, joined by transaction ID, safe HTTP(S) link only; no generated/fake link. Failed history load now displays an error.
- Validation: real history page displayed Donation Type and Tax Receipt columns but returned no payment rows for the selected pledge. Mocked join/error/unsafe-URL tests passed.

## Pledge — Edit

- Status: saved-campaign mapping corrected; live save pending.
- Files changed: giving setup files.
- Fix: saved `campaign_id` overrides stale route context; preserve pledge record fields, source endpoint and `schedulePaymentId` route spelling; Update disabled until campaign loaded.
- Validation: six real pledges loaded with Edit links and pledge IDs. The selected pledge restored $30, its due date and VISA payment source, then displayed a saved-campaign load error; Update remained disabled. Automated saved-campaign/update test passed. No pledge updated remotely.

## Donation Wallet — Add Card

- Status: safety/error handling hardened; reported live save failure not yet diagnosed or resolved.
- Files changed: `card-setup.component.ts`, `.spec.ts`.
- Root cause: not established. Existing Stripe/setup/persistence contract matches Web; do not claim a new root cause without a failed provider/API response.
- Fix: require a tokenized `payment_method`, reject account/wallet changes, reject backend status-error responses. Existing successful-SetupIntent retry behavior avoids confirming twice.
- Payment/tokenization validation: tests passed for provider-before-backend order, decline handling, missing token, backend errors and persistence retry. DEV frontend uses a Stripe test publishable key. Fourteen wallet entries loaded. Stripe iframes were mounted but showed no usable input controls in this in-app browser, so no sandbox card was submitted. No PAN/CVV logged, stored or sent to GiveAnywhere.

## Build

- Command: `node node_modules/@angular/cli/bin/ng.js build --configuration development`.
- Result: passed; no compile/template/type errors or warnings reported by this development build.
- Focused tests: `node node_modules/@angular/cli/bin/ng.js test --watch=false --isolate --include='src/app/features/individual/*.spec.ts' --exclude='src/app/features/individual/team-host-integration.spec.ts' --runner-config='C:/Users/Joe/Documents/ChatGPT/Sync Web to Web2.0/login-vitest.config.mjs'`.
- Result: 17 files / 117 tests passed. These are automated/mocked tests, not remote persistence evidence.
- Broader run: 121 passed / 4 failed. All four failures were in the existing Campaign host fixture: mocked ActivatedRoute lacks `paramMap` required by CampaignEditPage. Production Campaign code and that unrelated fixture were not changed.
- `node tools/check-component-files.cjs`: 165 components, no errors.
- `node tools/check-platform-ui.cjs`: 76 grids / 30 date grids, no errors.
- `git diff --check`: passed (Git warned about LF-to-CRLF conversion).

## Local Deployment

- Reused the existing development server at http://127.0.0.1:4317. No second server or shared deployment.
- Repository start command: `node node_modules/@angular/cli/bin/ng.js serve --configuration development --host 127.0.0.1 --port 4317`.
- Startup status: serving updated pages; hot-rebuild success confirmed in local log. Authenticated as the user-provided Individual test account without saving credentials to files.
- Browser checks used the computer-use skill. Console inspection returned no captured errors for the checked wallet/recurring pages; this is not a comprehensive network trace. Narrow viewport inspected; desktop/mobile visual parity not fully certified.

## Remaining Blockers

- Sponsorship API load failed. A public read of the test campaign info endpoint received no response within a 40-second curl limit; campaign dashboard reads eventually succeeded. This does not establish the cause of the backend/network delay.
- Secure Stripe iframe inputs unavailable in the controlled browser. Real sandbox tokenization/persistence and the original Add Card failure remain unverified.
- Checkout opening verified after approval; payment submission remains untested.
- A disposable schedule/pledge and confirmed sandbox mutation scope are still needed for safe create/update/cancel verification. Existing records were not changed.
- Selected pledge history returned no payment rows; no real tax-receipt link was available to open.
