# Individual pages button audit

Source review: Web2.0 Individual routes and shared My Account/Referral controls, compared with GoGiveAnywhere.Web origin/develop. No live payments, messages, admissions, deletions, or account changes were performed. This is an audit, not a claim of end-to-end parity.

## Confirmed unresolved findings

| Priority | Page/action | Evidence and effect |
|---|---|---|
| High | Add Card / Save Card | individual-web-repo.pages.ts:666–700 renders placeholders instead of Stripe fields, discards setup response, and submits only cardholder name/account metadata without a Stripe payment token or setup intent. No result/error feedback. Web add-card component implements Stripe card collection. |
| High | Verify Bank | individual-web-repo.pages.ts:720 button has no click/submit binding; class only creates form controls. Web verify-bank-account component retrieves and verifies Stripe SetupIntent. |
| High | Find & Give / Donate Now | individual-web-repo.pages.ts:318 has no handler or destination. Organization selection only reveals constant campaignCards rather than selected nonprofit campaigns. |
| High | Recurring Donations / Edit and Delete | Web newui-individual-recurring-donations includes both row actions. Web2.0 component (lines 372–406) omits the Actions column entirely. |
| High | Wallet / pending bank verification | Web payment-sources provides /verifybankaccount/:payment_method_id. Web2.0 wallet has only four display columns, no verification link; getPaymentRows also discards source identifiers. |
| Medium | Sponsor Nonprofit / Sponsor | Service converts API failures to null; component navigates regardless of response. Missing identifiers silently return. No pending/error feedback. |
| Medium | Team invitation / Accept | Missing required validation and pending/success/error feedback; request ends in subscribe() with no observer. Team dashboard response is discarded. |
| Medium | Ticket/Class / Admit | Mutations convert errors to null and refresh regardless. No error/busy feedback; null initial data can display ready state. Authorization must still be enforced by API; UI parity needs further comparison. |
| Medium | Sample-data fallback | Empty/error search, recurring, wallet, rewards, and legacy referral results become hardcoded rows. Team captain is hardcoded. This makes missing data look real and prevents reliable action validation. |
| Medium | Referrals routes | Dashboard tile targets shared /account/referrals, but activity-summary links target /individualdashboard/referrals, which loads an older sample-backed grid without shared referral actions. |

## Coverage inventory

| Area | Controls reviewed | Result |
|---|---|---|
| Dashboard/shared header | Tiles, Management Console, Sponsorships, profile, sign out | Route bindings present; referral route inconsistency above. |
| Find & Give | Search, organization selection, Donate Now, Go Back | Incomplete; see findings. |
| Track Donations | Date filter, year selection, PDF download, Excel export, receipt, Go Back | Handlers present; PDF output and external receipt require browser verification. |
| Recurring list | Add recurring donation, row actions | Add route exists; edit/delete omitted. |
| Pledge list/history | Add, history, payment link, edit, delete/confirm/cancel, Go Back | Bindings present; delete refresh/error implemented. Payment/history/edit need real identifiers and external flow verification. |
| Giving setup | Save, Cancel, campaign/payment selectors | Validation, API requests, error handling and return navigation covered by tests. Live payment behavior unverified. |
| Wallet | Add Card, Add Bank, verification | Add routes exist; card and verify incomplete. Pending verification action missing. |
| Add Bank | Continue/confirmation, Cancel | Stripe integration and save flow present; automated mocked tests pass. Live Stripe verification not performed. |
| Sponsorship tracking | View, edit/save/cancel, upload/remove image, delete/confirm/cancel | Handlers and focused tests present. Live backend unverified. |
| Sponsor nonprofit | Search, select organization, Sponsor | Bound but failure handling incomplete. |
| Rewards | Display grid | No row action; sample fallback needs removal. |
| Referral/shared account | Copy link, details/update, share, email provider, onboard/verify, collect/redeem, filters/export, retry | Handlers and model tests present. Clipboard/external navigation/payouts not executed. |
| Legacy referrals | Grid and navigation | Does not expose shared actions. |
| Ticket/class admission | Admit, directions | Bound; missing feedback and readiness guards. |
| Team invitation/captain | Accept invitation, Go Back | Invitation incomplete; captain sample data. |
| Scheduled-payment return | Return to Dashboard | Bound. Both Web and port treat this as a completion/return page; it is not the cancellation API action. |
| My Account | Profile save/cancel/upload; password/MFA; compose/send/cancel/delete; payment filter; navigation | Recent focused tests pass; actual SMS/password/message/deletion not executed. No blanket live-functionality claim. |

## Validation

Angular test build passed. Seven suites, 39 tests passed (Individual and My Account specs). Tests cover implemented portions, not the unimplemented controls above.

No application changes or deployment performed during this audit. Recommended repair order: real campaign donation navigation; Stripe Add Card and bank verification; recurring actions and real-data empty/error states; remaining action feedback and route consistency. Preserve Web functionality and use bordered Syncfusion controls; Stripe-owned payment inputs remain Stripe controls.
