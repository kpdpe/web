# Current reconciliation outcome

## Latest provider and deployed verification

Not complete.235 source entries now comprise155 uninspected,66 implemented/verification pending,10 partial,1 reviewed unmounted source,3 recovery. Counts below are historical. Two source callback/onboarding components received semantic review, not a parity pass.25 focused mocked tests passed; deployed missing-payment and social-cancellation states verified. Actual provider success, comprehensive visuals and remaining semantic reviews are open. Preview onboarding route falls back home, and cross-tenant team administration failure remains. See provider-visual-reconciliation.md and nonproduction-verification.md.

## Latest outcome after authorized backend extension

Paired CRM action clearing is implemented and locally verified, alongside template-description validation and published-resource preview. Current full suite:89 files/639 tests; backend:11 new action checks plus68 marketing-resource checks; consuming API build passed. No deployment or live mutation. Inventory remains235 source/161 target,157 uninspected,66 implemented/verification pending,9 partial,3 source-defect recoveries. The overall migration is **not complete**; semantic backlog, exhaustive equivalent-state visuals, actual exports and permitted runtime/provider checks remain. Backend release dependency is documented in the current checkpoint.

## Latest reconciliation — September 26, 2026

**Not complete.** Current automated evidence: 89 files/637 tests passing; production build passing with existing warnings and unchanged budgets; 161 production components structurally compliant. CRM template editing and email workflow integrations were expanded and source contracts corrected. Source AddEditCreateEmailComponent is now explicitly accounted for, with full visual/runtime verification pending.

Open categories remain: semantic source-component backlog, detailed CRM/header/management responsibilities, remaining reporting presentation parity and actual Excel downloads, full source-versus-target meaningful-state visuals, and authorized provider/persistence/tenant runtime checks. Four legacy pledge URLs provide safe recovery, not transactional parity. Privacy/authentication remain intentionally excluded. CRM empty-action deletion requires backend support; the UI refuses to imply success. See the newest migration-status checkpoint for exact next steps; older sections below are historical.

## Financial reports and payment-state reconciliation — September 26, 2026

Implemented since the preceding checkpoint:
- Financial Overview now uses Web's distinct campaign transaction/goal query, campaign IDs rather than names, target goals, per-campaign average-donation pie, and Syncfusion monthly Column/Spline chart with all selected months. Existing fees/net/donor columns remain. Source Donor Summary navigation preserves filters; the source pie-click handler is empty, so no invented pie action was added.
- Reporting Guide Me opens a Syncfusion dialog. The source video is created only on explicit Watch action and removed on close. Source current-month/new-donor trend, detail report state and footer aggregates are retained.
- Fixed calendar-date timezone shifts in transaction dates, CRM dates and monthly channel buckets. Forecast now includes Recurring, Pledge and Overall totals/counts/averages. Registered missing accumulation-chart legend providers.
- Browser-found mobile grid overflow corrected: at actual 355 CSS pixels, document width 341px and grid content 178px with 900px internal scroll width/overflow auto. This is target-only evidence, not a running-Web visual comparison. Checked financial, donor drill-down, fees, promo, CRM email/engagement/revenue, segmentation, channel summary and new-donor views using loopback synthetic data. Help opens/closes; no video/provider request was made. Two Excel download-event waits timed out without a visible export error; actual file creation remains unverified, not passed.
- Payment confirmation source success/error card design restored while retaining explicit target errors and provider-intent checks. Added navigation-cancellation test. Bank verification now displays source deadline/locked/expired states and stops provider verification if the signed-in account changed. All provider tests are mocked; authentication/privacy implementation remains deferred.

Verification: full isolated suite passed 89 files / 617 tests before the two newest payment tests; latest focused payment/reporting run passed 3 files / 35 tests. Production build passed at 3.04 MB initial with existing budget/CommonJS warnings and unchanged budgets; 161 production components pass structural checks. A subsequent final build/full-suite run is still needed for the latest payment notices. Unisolated runs exposed cross-file confirmation-mock leakage; a four-worker isolated run passed without increasing timeouts, dropping tests or weakening assertions.

Migration is NOT complete. Remaining work includes unreviewed source-component responsibilities, remaining reporting presentation/detail parity, complete source-equivalent page/state visual comparisons, and actual browser export confirmation. Four legacy pledge links still need authoritative transaction-identifier mappings; safe recovery is implemented, not transactional parity. Real provider callbacks, persistence and server-side tenant denial require an approved nonproduction environment/accounts and mutation authorization. No live mutations, payments, messages, commits, pushes or deployments occurred.

Next implementation steps: inspect remaining CRM email-template flyer/action/preview responsibilities and management-console capability parity; reconcile the explicit source inventory one component at a time. Keep all source contract/visual gaps open until evidenced. Do not rerun historical externalization/public-page staging scripts or overwrite the mounted route matrix with heuristic output.


## Active reporting and shared-control continuation — September 26, 2026

This section supersedes older reporting-gap descriptions. Work remains in progress; privacy/authentication stay user-deferred. No deployment, commit, push, live mutation, payment, outreach or real microphone permission request occurred.

Implemented source-derived operational donor summary, donation-type stacked charts, recurring/pledge forecast, segmentation/retention, channel share/activity, platform fees and promo-code queries. All five operational and three CRM menus are present. CRM now includes mail summary, all nine engagement queries/eight metrics, three trends, action funds and revenue impact. Donor/channel participation supports campaign/channel grouping, sorted top-five donor drill-down, complete corresponding grid and Back. Source campaign identity, filters, permissions and canonical tenant selection are retained. Distinct equal-named campaigns no longer merge in drill-downs.

Sample reporting now follows the actual Web contract: a configured sample API base and demo organization, not the unsupported is_sample_data request field. Live tenant context is never replaced. The local preview uses loopback synthetic IDs; normal sample settings match Web's dev sample endpoint. SQL trigger/poll share the selected base, validate execution IDs, cancel stale requests and bound polling. No sample/live remote endpoint was called.

Detailed reconciliation found and fixed the New Donor List chart: it now queries each donor's first transaction over twelve months, rather than counting the current-month grid rows. Campaign/Donor Summary navigation carries selected campaigns/date range; invalid incoming campaign IDs fail closed. Source current-campaign labels and footer sums are restored. Report help/video interaction and complete Financial Overview parity still require reconciliation.

Shared ReadMoreComponent is restored in donation/nonprofit sponsor/public sponsor hosts with external files and accessible Syncfusion buttons. Source SpeechToText behavior is restored: restart after a recognition session ends, retain final transcript, source waveform/button styling, cancel/confirm cleanup, permission errors and stale permission-request cleanup. Microphone tests are fully mocked. Email redirect was inspected against the source public PUT tracking contract; existing target timeout, unsafe-URL rejection and continue-on-tracking-failure improvements are retained.

Verification baseline for this continuation: 87 files / 603 tests passed before the subsequent Read More, speech, new-donor and navigation additions. Production build passed at 3.04 MB initial with unchanged budgets; structural check passed at 160 components before Read More (now 161 expected, recheck pending). Focused Read More/sponsor tests passed 3 files / 18 tests; speech tests passed 4/4; reporting tests passed 56 before the latest two navigation tests (currently running). These are local/mock checks, not backend/provider certification.

Browser checks used a loopback fixture server which does not execute SQL, forward requests or permit business mutations. Donor drill-down and fee metrics/charts rendered at desktop width. Mobile reporting menus, filters, CRM metrics/charts and promo grid rendered; the grid has internal horizontal overflow, with no document overflow observed. Fixed source Platform Fees icon omission and wrapping of mobile dashboard-tab labels. Requested mobile viewport 390px yielded 355 CSS pixels under the current browser sizing; do not claim an exact 390-CSS-pixel capture. No equivalent-state running-Web screenshot comparison is certified.

Exact next work: collect current focused tests; finish reporting help and remaining financial-dashboard responsibilities and date/month presentation checks; verify all reporting menu states and export in browser after rebuild; continue the explicit source-component inventory backlog and equivalent-state source comparisons. Keep genuine legacy pledge identifier and authorized provider/persistence/server-tenant runtime blockers open. Do not regenerate or overwrite mounted route evidence with the naive route heuristic. Do not rerun old externalization/public-page staging scripts.


This is an honest checkpoint, **not full migration sign-off**. Privacy and authentication are deferred by the user. No deployment, commit, push, outreach, real payment or production mutation was performed.

## Reporting continuation

Donor payment-type filtering and hidden fee/net export columns are implemented. Operational donor/channel transaction tables now use the source view and pledge classification, tenant/campaign/date scope, subscription gating, payment/channel filters, and channel Excel export. Reporting/auction Excel export providers and reporting checkbox-selection provider are registered. Invalid filters, stale responses and campaign-load failures are handled without showing obsolete totals.

Full regression: **83 files / 557 tests passed**, including nine new reporting cases. Production build passed at 3.04 MB initial with unchanged budgets and existing warnings; structural check remains 159 components/zero errors. Browser reproduction of the auction warning, new reporting visuals and source screenshot comparisons remain pending. Earlier test counts below describe the previous completed pass.

Operational dashboards are still partial: charts/drill-downs, donor retention/forecast, segmentation, fees and promo-code reports remain. All three CRM report sections also remain. These are actual implementation gaps, separate from the 167-component semantic audit backlog. No legacy pledge contract or runtime blocker was resolved by these reporting changes.

## Implemented and verified in this continuation

- Five non-privacy source URLs now have explicit, guarded recovery handling. See [legacy URL evidence](web-to-web20-legacy-url-reconciliation.md). Existing routes and query/fragment context are preserved.
- Mobile team grid data scrolls horizontally with its header aligned; source edit/delete icons are reachable and no longer overlap.
- Syncfusion row-copy actions now match loaded member IDs rather than reference identity. Unknown IDs and mismatched teams are still rejected. The real browser edit dialog opens and Cancel closes it without saving.
- Source partner colors were rechecked at desktop and390px. Pledge recovery renders at both sizes and its My Pledges link retains context. Auction recovery guidance survives the empty-list response.
- Shared confirmation test factories are isolated without weakening assertions or extending timeouts.

## Verification summary

| Category | Result |
| --- | --- |
| Combined automated suite |82 files /548 tests passed |
| Production build |Passed; initial3.04MB; unchanged budgets; existing warnings retained |
| Production component structure |159 classes;zero inline templates/styles;zero multiple-component files;scanner zero errors |
| Mounted route discovery |243 source /299 target;two unmatched privacy URLs deferred |
| Source component evidence |235 classes:56 implemented with verification pending;9 partially implemented;3 source defects with recovery;167 not yet semantically inspected |
| Whitespace |Normal repository `git diff --check` passed; do not override Windows line-ending normalization |

The167 uninspected records are an **audit backlog, not167 proven missing components**. Likewise299 routes are not proof of235 components' behavioral parity. API/action inventories are discovery lists, not certified request contracts.

## Remaining non-deferred work

1. Reporting consumers: integrate remaining source Search pay-type/channel filtering and reconcile operational/CRM report menu sections.
2. Complete class-by-class API/action/validation/permission comparisons for uninspected and partial records. Preserve valid target improvements. Update evidence only after inspecting the actual responsibility, not by name/route matching.
3. Complete equivalent-state source-versus-target visual checks, all loading/error/validation and keyboard/focus states, and authorized sandbox/provider persistence checks. Current browser checks are local target-only samples.

Exact old pledge transaction intent remains unsupported by the source identifiers. Recovery is implemented; do not turn a scheduled-payment ID into a donor pledge ID to remove this caveat.

## Resume efficiently

Start with remaining ReportingPage filter/menu responsibilities, then the explicit inventory backlog. Do not rerun historical component externalization or public-page staging. Preserve dirty/concurrent changes and the existing full regression suite. No publishing is authorized. Local preview services are stopped at handoff; restart only against synthetic fixtures for browser checks.
