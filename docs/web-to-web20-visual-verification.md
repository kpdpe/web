# Visual verification

## Local reconciliation — September 27, 2026 UTC (latest)

Source pricing at390px compared with local DEV target. Restored stacked mobile plan cards, nonoverlapping Annual badge and16 FAQ questions in five groups. Monthly selection and FAQ expansion verified in the actual Syncfusion UI; long question wrapping corrected. Campaign mobile hero/Guide Me modal inspected; social cancellation card inspected desktop/mobile and account alias. Screenshots and remaining differences are recorded in component-visual-reconciliation-2026-09-27.md. These sampled checks do not certify whole-page parity: pricing lower sections, desktop matrix, active FAQ color, campaign shell/grid differences and positive callback rendering remain open. No real payment or business mutation occurred.

## Latest deployed comparisons

See provider-visual-reconciliation.md: pricing desktop annual/monthly and390px mobile, payment incomplete recovery desktop/mobile, root social provider cancellation desktop. These are sampled-state comparisons, not exhaustive coverage. Target pricing Annual badge overlaps on mobile; source FAQ absent from target; callback and campaign layouts differ. Target recovery text is readable; viewport390/document375 on inspected mobile states. Positive payment/onboarding states not verified. Earlier missing-environment statements below are historical.

## Operational export continuation — September 26, 2026

Later follow-up supersedes the FAQ appearance and field-name gaps below: scoped FAQ transparency, white headings and50%-white answer text verified from rendered styles; source-dark appearance restored while keeping focus-visible outline.12 textbox names and2 numeric names verified in browser; interactive Organization Type combobox accessible by label, opens9 options and selects Consultant. No valid submission. Updated target-partner-faq.png and target-partner-form-mobile.png. The nested non-focusable Syncfusion input still announces its selected value, while the focusable composite has the correct field name.

Why Partner and Become Partner also captured at390px. Source Bootstrap5 responsive display/heading/font utility sizing restored (Why Partner h1=30.99px at390px). Source/target main section headings retained; target FAQ had five object placeholders, now corrected to strings. Actual browser second question expanded=true, first=false; corresponding answer visible. Automated regression checks template input strings, not Syncfusion rendering (Node interop limitation). Screenshots: source/target-why-partner-mobile.png, source/target-become-partner-mobile.png and target-partner-faq.png. Become Partner Start Your Application scroll and blank Submit produce four field alerts plus summary, without valid submission; target-partner-validation-mobile.png. Still open: FAQ source-dark appearance, lower-page spacing, accessible input names, full section/state comparisons, source CDN/font fidelity. Header/footer differences retained and not called parity.

Paired partnership-program captures at actual1280 desktop and390 mobile expose target differences, now corrected in scoped partners-source.css: source heading700/Poppins declaration/white subtitle, buttons6px radius, main padding0, Bootstrap5 gutters12px and body paragraph14px at≤480px. Mobile paragraph width308.25px and document375px match source. Retained target header/footer are visibly different, not pixel-parity certified. Source fonts/CDN scripts remain blocked; mobile source navigation overlaps hero, limiting shell comparison. Main body capture is useful but not full-page/all-state certification. Evidence files: source-partner-desktop.png, target-partner-desktop-before.png, target-partner-desktop-after.png, source-partner-mobile.png, target-partner-mobile.png in workspace visual-comparison-continuation.

Reference route limitation: component-less source `onboarded` route throws NG04014 in dev mode. Excluded in the isolated runtime only; that URL is not tested. See source-visual-reference/LOCAL-VISUAL-REFERENCE.md for all reference deviations.

- Corrected stale displayed grid columns across Donor Activity/Channel Activity/drill-down transitions using direct column models. Browser: Channel/Donor Name/Email/Give Amount; donor mode restores Pay Type; donor drill-down hides it.
- Read-only workbook checks: Campaign Performance.xlsx Sheet1 A1:G3 has two campaigns and correct fixture totals; Intake Revenue By Channel (1).xlsx A1:D4 has all three rows; (2).xlsx A1:D2 has only Event/Local Donor3/150. The pre-fix channel workbook was already correct; the defect was stale screen columns.
- Target screenshots in workspace visual-comparison-continuation/channel-event.png and donor-drilldown-mobile.png. Actual mobile viewport390/document375/grid260/scrollWidth570, internal overflow auto. No target console warnings/errors in this check.
- Source CRM email-grid exports are commented out. Separate CrmComponent is unmounted and undeclared with incomplete backing TS. Not a missing reachable export action.
- Source reference compiled from origin/develop11654ff19bbcde3f87a2e5565f4b336d122040fb in an isolated workspace. Npm-style dependency hoisting, loopback environment, external-blocking CSP, explicit JIT compiler import and provider-disabled bootstrap are reference-only adaptations. Remote CDN/media/provider behavior cannot be certified from this reference.

## Export and responsive verification — September 26, 2026

Additional populated auction follow-up:synthetic list and item routes render without console warnings/errors. Source list/item templates have allowExcelExport but no user-facing export button, matching target; no invented export interaction. Browser inspection exposed clipped actions and nested minimum-width behavior. Scoped auction external CSS restores min-width0/width100% and internal overflow auto. At390px, document375px/grid250px/table970px. Horizontal wheel scrolling reaches both Edit/Delete, with header/body scrollLeft720 and visible scrollbar. No edit/delete submitted. This supersedes the empty-only auction row below, not full source visual parity.

Loopback-only synthetic data; no production/provider calls or business mutations. Actual downloaded workbooks were inspected read-only, not merely inferred from a click or download event.

| Check | Evidence / result |
| --- | --- |
| New Donor List export | Downloads/Donor List.xlsx, Sheet1 A1:D4: four expected headers and three fixture donors. |
| Donor Summary export | Post-fix Donor Summary (2).xlsx, Sheet1 A1:H5: three donors, hidden Fee/Net columns, Total footer $300/$6/$294. |
| Pledge-filtered export | Donor Summary (1).xlsx, Sheet1 A1:H3: only Local Donor3, $150/$2/$148; inspected before lifecycle patch. |
| Campaign Summary export | Campaign Summary.xlsx, Sheet1 A1:F5: three rows and $300/$6/$294 footer; post-fix. |
| Report deep-link/refresh | Initial browser run exposed internal service-locator initialization error. Direct column/aggregate model binding fixed the detail grid; fresh Donor Summary and Campaign Summary refresh show populated grids and no console warnings/errors. |
| Search/payment filter | Search Local Donor2 yields one recurring donor; clearing and selecting Pledge yields only Local Donor3. Empty transitional state settles to expected filtered row. |
| Mobile | Donor viewport390/document375; grid content210/scroll1050 with overflow auto. Campaign heading/filter layout inspected at requested390 after correction. Screenshots inspected in-tool, not persisted or source-compared. |
| Auction warning follow-up | Fresh desktop auction-list empty-state grid renders with no console warnings/errors. No populated auction/item export checked. |

Download-event waits are unreliable in this browser integration: a12-second wait timed out while a valid file was saved. Do not classify that timeout alone as application export failure. No all-report export certification is implied. Full source/target comparisons and other workflow/state coverage remain pending; existing historical evidence below is unchanged.

Latest automated follow-up:639 frontend tests pass after published-resource preview/description validation and paired backend action clearing. Resource HTML preview has automated coverage only; no additional browser or running-source parity claim. Backend11 local action checks and68 resource checks do not count as visual or live-persistence evidence.

## Latest CRM loopback checks — September 26, 2026

Computer-use browser checks used synthetic fixture responses on 127.0.0.1:4317/4318 only. Verified template inheritance populates subject/description/body, the token dialog shows the donor definition, and Preview shows current HTML with inert action text in a sandboxed frame. Checked mobile one-time/schedule/trigger controls and date-only scheduling notice. At actual355px CSS viewport, document width342px for email form and preview dialog width355px; no elements exceeded viewport in the preview DOM check. Temporary viewport override reset afterward. Screenshots inspected in-tool, not saved or pixel-diffed.

No Send, Schedule, Save Trigger, remote upload or provider operation executed. Full running-Web equivalent-state comparisons remain unverified; source checkout lacks node_modules. These spot checks do not cover every page, error state, keyboard interaction or persisted operation. Latest full local suite:89 files/637 tests; production build passed. Historical sections below retain earlier evidence and limits.

Status: limited target-only browser spot checks performed; source-versus-target parity remains unverified.

Reporting continuation: new donor payment filter, operational donor/channel tables and export-provider registration have automated/build checks only. Desktop/mobile, keyboard, populated/empty/loading/error visual comparisons and actual export remain pending. No new screenshots or runtime warning-resolution claim is made in this pass.

## Latest loopback-only browser verification

Actual target rendering used synthetic fixtures on127.0.0.1 ports4317/4318. No upstream API, payment, invitation, save, delete, upgrade or production mutation. Screenshots inspected in-tool; no durable screenshot files or pixel-diff results claimed.

| Surface | Checked state | Result / limit |
| --- | --- | --- |
| Partner application | Desktop and390px hero/CTAs | Source violet background and button/text colors render after scoped palette fix; mobile content fits. Full form/source screenshot comparison pending. |
| Team captain |390px data scrolling | Actual data viewport289px/table620px; scrollbar reaches actions. Header and content both scrollLeft330, distinct from pager scrolling. |
| Team actions |390px icons/edit dialog | Source icons no longer overlap. Synthetic authenticated Edit opens populated modal; controls fit. Cancel closes without save. Added copied-row regression after browser exposed ignored actions. |
| Legacy auction URL | Guarded page with empty fixture list | Missing-context explanation persists alongside empty state; URL/query/fragment retained. Populated list not checked. |
| Legacy pledge recovery | Synthetic individual;390px and desktop | Explanation and My Pledges button render; mobile document width375px within390px viewport. Button navigates to real pledge list retaining query/fragment. Desktop notice uses a single reading column rather than the inherited two-column form grid. |
| CRM editor, prior active pass | Desktop/mobile typing and Bold | Lazy theme/toolbar rendered; synthetic text became bold. No Save/send. |
| Billing, prior active pass | Desktop catalog and390px confirmation | Fixture prices/annual toggle rendered; confirmation fits. Cancel used; no charge. |
| White-label, prior active pass | Desktop/mobile entry and navigation | Layout wraps and context reaches signup; no submission. |

Remaining: all equivalent-state source/target captures; comprehensive loading/error/validation/keyboard/focus checks; provider/sandbox persistence. Privacy/authentication implementation is deferred. Controller tests do not establish visual parity.

## Organization-home download copy actions

Existing target download card/read-only code layout retained; added Syncfusion copy buttons and accessible input names. No new assets/styles. Browser clipboard permissions, responsive code/buttons and source-layout parity have not been inspected in this narrow patch. Controller tests are not browser or visual evidence.

## Captain member action continuation

Added Syncfusion invitation input/buttons, member-edit dialog, grid action buttons/search and source page-size options. CSS keeps horizontal scrolling and wrapping dialog actions. Production compilation and mocked controller tests are not visual evidence: desktop/mobile modal focus, accessible input labels, action-column reachability and source comparison remain pending. No browser action or live invitation was performed in this batch.

## EIN/team continuation — visual verification pending

EIN source layout/classes/two illustrations and external CSS ported with Syncfusion buttons/password field. Responsive selector no longer embeds a source compiler-generated attribute. Re-entering a password is an intentional security-related UX difference. No browser check of EIN or API-backed captain members in this batch. Verify desktop/mobile columns, expired/error/retry states, input label, grid scrolling and real widget behavior before claiming visual parity.

## Email verification local browser check

Inspected `/auth/emailverification` through computer-use on localhost. Source illustration and scoped stylesheet render. Initial desktop check exposed row-gap wrapping; fixed locally and rechecked two-column arrangement. Added an accessible name to the Syncfusion input and confirmed it in the browser accessibility tree. At390px the form stacks, buttons remain within the page, and measured document scrollWidth equals viewport width390. Temporary viewport override reset afterward.

No verification code entered or resend/submission triggered. Disabled/initial state only; no authenticated/provider behavior checked. Source application was not launched for equivalent-state pixel comparison. Screenshots inspected in-tool; no durable screenshot artifact saved. Other onboarding/billing/white-label/team pages remain unverified.

## Latest onboarding batch — not visually verified

Account onboarding, Stripe verification and determination-letter upload compile with source template structure, scoped shared CSS, local external CSS and five original completion assets. Buttons and file selection use Syncfusion. Automated contract tests do not instantiate the real provider or certify widget rendering.

Pending: equivalent-state source/target captures at desktop and narrow mobile widths; loading/error/complete/letter-preview states; keyboard upload/remove/retry controls; text wrapping and completion-button layout; authenticated history/refresh and payment-provider callbacks. No new screenshots or visual passes are claimed for this batch.

## Continuation scope

NonprofitInfoComponent and community handoff changes were verified through compilation and mocked behavior tests only. Source nonprofit template hierarchy/classes and shared styles were retained; static inline declarations moved into local CSS. Browser rendering, keyboard interaction, responsive source comparison and authenticated/provider runtime checks remain pending. Earlier public-page browser checks below do not cover this new component.

## Browser checks on September 26, 2026

- /solutions/revenuechannel/storecreate: inspected desktop and 390 x 844 mobile viewport. Source heading, store illustration, numbered instructions and scoped source CSS render; mobile sections stack.
- /feature/backoffice/crm: inspected at 390 x 844. Source text, Guide Me link and illustration render; no form submissions or remote media requests were triggered by interaction.
- /solutions: inspected after navigating from source pages. Existing target Platform landing remains, with its guided-fundraising content and shared header/footer.
- Temporary mobile viewport override reset after inspection.

These checks are not pixel comparisons, do not certify every asset/link or all 34 pages, and do not verify authenticated functionality. The source development application was not launched for equivalent-state comparison.

Externalized templates and shared CSS imports preserve existing target markup/style content, followed by formatting. This does not establish visual equivalence with the original Web design.

Pending browser checks:

- Management console desktop/mobile, staff restrictions, account switching, summary empty/error states, and chart rendering.
- Source-versus-target layouts for each migrated feature.
- Syncfusion grids: reachable horizontal scrollbar, aligned columns, visible action icons, keyboard access.
- External CSS cascade/order after extraction, especially AI recommendation styles and organization summary styles.
- Public and authenticated deep links, refresh, history navigation, and provider callback states.

Screenshots were inspected through the browser tool; no durable screenshot artifact or pixel-comparison report was created.

## Active reporting and shared-control continuation — September 26, 2026

This section supersedes older reporting-gap descriptions. Work remains in progress; privacy/authentication stay user-deferred. No deployment, commit, push, live mutation, payment, outreach or real microphone permission request occurred.

Implemented source-derived operational donor summary, donation-type stacked charts, recurring/pledge forecast, segmentation/retention, channel share/activity, platform fees and promo-code queries. All five operational and three CRM menus are present. CRM now includes mail summary, all nine engagement queries/eight metrics, three trends, action funds and revenue impact. Donor/channel participation supports campaign/channel grouping, sorted top-five donor drill-down, complete corresponding grid and Back. Source campaign identity, filters, permissions and canonical tenant selection are retained. Distinct equal-named campaigns no longer merge in drill-downs.

Sample reporting now follows the actual Web contract: a configured sample API base and demo organization, not the unsupported is_sample_data request field. Live tenant context is never replaced. The local preview uses loopback synthetic IDs; normal sample settings match Web's dev sample endpoint. SQL trigger/poll share the selected base, validate execution IDs, cancel stale requests and bound polling. No sample/live remote endpoint was called.

Detailed reconciliation found and fixed the New Donor List chart: it now queries each donor's first transaction over twelve months, rather than counting the current-month grid rows. Campaign/Donor Summary navigation carries selected campaigns/date range; invalid incoming campaign IDs fail closed. Source current-campaign labels and footer sums are restored. Report help/video interaction and complete Financial Overview parity still require reconciliation.

Shared ReadMoreComponent is restored in donation/nonprofit sponsor/public sponsor hosts with external files and accessible Syncfusion buttons. Source SpeechToText behavior is restored: restart after a recognition session ends, retain final transcript, source waveform/button styling, cancel/confirm cleanup, permission errors and stale permission-request cleanup. Microphone tests are fully mocked. Email redirect was inspected against the source public PUT tracking contract; existing target timeout, unsafe-URL rejection and continue-on-tracking-failure improvements are retained.

Verification baseline for this continuation: 87 files / 603 tests passed before the subsequent Read More, speech, new-donor and navigation additions. Production build passed at 3.04 MB initial with unchanged budgets; structural check passed at 160 components before Read More (now 161 expected, recheck pending). Focused Read More/sponsor tests passed 3 files / 18 tests; speech tests passed 4/4; reporting tests passed 56 before the latest two navigation tests (currently running). These are local/mock checks, not backend/provider certification.

Browser checks used a loopback fixture server which does not execute SQL, forward requests or permit business mutations. Donor drill-down and fee metrics/charts rendered at desktop width. Mobile reporting menus, filters, CRM metrics/charts and promo grid rendered; the grid has internal horizontal overflow, with no document overflow observed. Fixed source Platform Fees icon omission and wrapping of mobile dashboard-tab labels. Requested mobile viewport 390px yielded 355 CSS pixels under the current browser sizing; do not claim an exact 390-CSS-pixel capture. No equivalent-state running-Web screenshot comparison is certified.

Exact next work: collect current focused tests; finish reporting help and remaining financial-dashboard responsibilities and date/month presentation checks; verify all reporting menu states and export in browser after rebuild; continue the explicit source-component inventory backlog and equivalent-state source comparisons. Keep genuine legacy pledge identifier and authorized provider/persistence/server-tenant runtime blockers open. Do not regenerate or overwrite mounted route evidence with the naive route heuristic. Do not rerun old externalization/public-page staging scripts.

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
