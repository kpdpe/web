# Local port implementation progress — September 25, 2026

## Status

This implementation closes a first group of confirmed gaps. **The full Web → Web2.0 port is not complete and platform-wide functional backward compatibility is not established.** The original full audit remains the work ledger; passing compilation is not proof of parity.

No deployment, commit, push, remote infrastructure change, real payment, real bank verification, nonprofit import, email, or remote wallet write was executed. Web remains read-only and its working tree is clean. The existing AGENTS.md edit predates this implementation and was preserved.

## Root causes corrected

- Recurring donations read scheduled_payments rather than the source schedule_payments, showed fabricated fallback rows, used different grid fields, and omitted edit/delete and paid-date enrichment.
- Find & Give ignored the selected organization, showed fixed campaign cards, and had an inactive Donate button.
- Wallet rows discarded payment-method identifiers and substituted sample cards for empty or failed responses. Pending bank verification and organization default-payment controls were missing.
- Verify Bank was only a form with an inactive button.
- The separate individual referral page displayed fabricated balances/referrals despite an existing reusable working referral dashboard.
- Rewards invented eligibility/progress data; the source implementation is explicitly Coming Soon.
- Contact Us omitted required phone input, omitted an editable subject, changed request-property casing, and placed API logic in the component.
- The payment-confirmation URL and Stripe/API workflow were absent.
- Sponsorship editing was reusable but coupled to Event's component directory and service.

## Source-to-target mapping and implementation

| Source Web workflow | Web2.0 implementation | Local correction |
| --- | --- | --- |
| pages/components/individual/donate + CampaignService + DashboardService | features/individual/donate.component.ts/html; IndividualService; CampaignService | Actual selected nonprofit campaigns, EIN padding/import contract and bounded refresh, source QR URL with payer ID, empty/error states, complete source state list. Import calls tested with mocks only. |
| newui-individual-recurring-donations + RecurringGivingService + SqlService | features/individual/newui-individual-recurring-donations.component.ts/html; recurring-donation.model.ts; IndividualService | Source envelope/filter/columns, paid dates, due dates, search/sort/page, Edit URL, confirmed Delete and reload. Corrected twice-monthly month-end rollover. |
| payment-sources + WalletService | features/individual/payment-sources.component.ts/html; IndividualService | Actual card/bank/PayPal/Venmo rows, verification IDs and links, organization defaults, preserved add-card/add-bank query parameters, loading/error states. |
| components/verify-bank-account | features/individual/verify-bank-account.component.ts/html | Pending-method lookup, mode-specific form, expiry/status checks, Stripe verification, wallet save, retry without duplicate verification, account check, context-aware return. |
| incentives/referral-program | Existing features/my-account/referral-dashboard.component reused by individual entry point | Actual referral data, copy/share and existing dashboard behavior replace sample page. |
| incentives/reward-eligibility | features/individual/reward-eligibility.component.html | Restored source Coming Soon content; removed fabricated rewards grid. |
| incentives/incentives-routing.module | features/incentives/incentives.routes.ts | Restored /incentives, /incentives/referrals, /incentives/rewards and /incentives/rewardeligibility with source authentication and redirects. |
| newui-contactus + AccountService.userContactUsRequest | features/contact/contact.page.ts/html; MyAccountService.userContactUsRequest | Required 10-digit phone, editable required subject, source lowercase request fields, external template and service-owned API call. |
| components/confirm-payment + RecurringGivingService.confirmPayment | features/individual/confirm-payment.component.ts/html; IndividualService | Restored public /confirmpayment/:intentid/:intentsecretkey?transactionid=..., source state transitions and confirmation request, corrected source parameter-case inconsistency, intent matching and failure states. |
| Events/manage-sponsorship-packages | shared/sponsorship/* with Event page/router wrappers | Moved existing editor, template, styles, model and tests; moved package API methods from EventService into one SponsorshipService. Event routes preserved. Raffle/Auction integrations are not yet ported. |

The repaired Find & Give, recurring, wallet and shared shell have separate TypeScript/HTML files. Other substantial inline templates still need their module-by-module pass. Tiny wrappers remain where they only delegate to an existing component.

## Organization/account context

- Recurring reads, paid-history query and deletion use the authenticated payer account ID, not organizationId.
- Donate URLs use the authenticated payer ID and the selected campaign's QR ID.
- Organization dashboard/import uses the selected nonprofit organization ID or normalized EIN, never its display name.
- Wallet lookup uses the account ID. Verification checks wallet ownership before saving the returned SetupIntent.
- Organization default-payment updates use organizationId; individual updates retain accountId.
- Shared sponsorship keeps organizationIdFor(session), including staff organization context, and event_id/event_type filtering.
- New Incentives routes use authGuard. Existing route/guard contracts remain covered by the frozen baseline regression test; additions are separately tested.

## Local validation

- Final Angular test suite: 277 tests passed across 54 files after the editable-subject template adjustment.
- Final local Angular development build: passed after the subject adjustment. Git diff whitespace validation also passed.
- Added mocked recurring, nonprofit-import, bank-verification, wallet and payment-confirmation tests. Existing sponsorship tests moved with the shared component and remain in the suite.
- An existing outreach test timed out once in the expanded full suite; its isolated rerun passed (7 tests), and the subsequent full suite passed without a change to that test or application behavior.
- No authenticated browser save/reload checks or remote API mutation tests were performed.

## Remaining gaps — do not mark complete

- Team Captain general-information/member-management composition and Team Invite behavior.
- Sponsor Nonprofit still has pre-existing sample fallback rows and incomplete source navigation/import handling; Find & Give is repaired separately.
- CRM rich-text editor and full module API/action/permission parity.
- Billing update/discount workflow.
- Signup/onboarding, email verification, EIN recovery, nonprofit information, determination-letter and white-label recurring/pledge workflows.
- Remaining unmatched source URLs beyond the restored Incentives and payment-confirmation URLs.
- Remaining substantial inline templates and flattened components, source shared Search/SubMenu/Downloads and shared promo-code boundaries.
- Raffle/Auction usage of the shared sponsorship editor and any source-backed order/claim workflow.
- Full source-to-target authorization, fields, validation, UI, response and business-flow verification for every module in the audit matrix.
- UI details not yet browser-verified, including source tutorial/media sections and new-tab donation behavior.

## Later verification — not executed

With separate authorization and appropriate test credentials: confirm authenticated payer/organization/staff context; recurring edit/delete/save/reload; Stripe test-mode verification and confirmation; wallet default persistence; real referral data/copy; Contact Us delivery; and package persistence across Event/Raffle/Auction. Browser-check direct URLs, refresh, back/forward, narrow screens and Syncfusion actions. Do not execute these against real donor payments or remote data under the current local-only task.

## Local files changed

Paths below are relative to E:/GiveAnywhere/WebApps/Web2.0. D entries for sponsorship are relocations to shared/sponsorship, not removal of the feature. Build output is under dist/NewWeb. Workspace port scripts and the original audit are local working artifacts.

```text
 M src/app/app.routes.ts
 M src/app/features/campaign/campaign.service.ts
 M src/app/features/contact/contact.page.ts
 M src/app/features/event/event-edit.page.ts
 M src/app/features/event/event.service.ts
 D src/app/features/event/sponsorship-package.model.ts
 D src/app/features/event/sponsorship-packages.component.css
 D src/app/features/event/sponsorship-packages.component.html
 D src/app/features/event/sponsorship-packages.component.spec.ts
 D src/app/features/event/sponsorship-packages.component.ts
 M src/app/features/event/sponsorship-packages.page.ts
 M src/app/features/individual/individual-web-repo.pages.ts
 M src/app/features/individual/individual.service.ts
 M src/app/features/my-account/my-account.service.ts
 M src/app/migration-router-regression.spec.ts
?? src/app/core/api/api-response.ts
?? src/app/features/contact/contact.page.html
?? src/app/features/incentives/incentives.routes.ts
?? src/app/features/individual/confirm-payment.component.html
?? src/app/features/individual/confirm-payment.component.spec.ts
?? src/app/features/individual/confirm-payment.component.ts
?? src/app/features/individual/donate.component.html
?? src/app/features/individual/donate.component.ts
?? src/app/features/individual/donate.service.spec.ts
?? src/app/features/individual/individual-feature-shell.component.html
?? src/app/features/individual/individual-feature-shell.component.ts
?? src/app/features/individual/newui-individual-recurring-donations.component.html
?? src/app/features/individual/newui-individual-recurring-donations.component.ts
?? src/app/features/individual/payment-sources.component.html
?? src/app/features/individual/payment-sources.component.ts
?? src/app/features/individual/recurring-donation.model.ts
?? src/app/features/individual/recurring-donation.spec.ts
?? src/app/features/individual/reward-eligibility.component.html
?? src/app/features/individual/verify-bank-account.component.html
?? src/app/features/individual/verify-bank-account.component.spec.ts
?? src/app/features/individual/verify-bank-account.component.ts
?? src/app/features/individual/wallet.service.spec.ts
?? src/app/shared/sponsorship/sponsorship-package.model.ts
?? src/app/shared/sponsorship/sponsorship-packages.component.css
?? src/app/shared/sponsorship/sponsorship-packages.component.html
?? src/app/shared/sponsorship/sponsorship-packages.component.spec.ts
?? src/app/shared/sponsorship/sponsorship-packages.component.ts
?? src/app/shared/sponsorship/sponsorship.service.ts
```

