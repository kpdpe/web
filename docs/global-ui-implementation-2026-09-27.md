# Shared UI batch — 27 September 2026

User authorized applying the recorded UI decisions locally. No deployment, publication, commit, push, payments, outreach or business-record mutations were performed. Existing changes to AGENTS.md, app.html, app.spec.ts and styles.css were preserved. Source reference: Web origin/develop, 11654ff19bbcde3f87a2e5565f4b336d122040fb.

## Implementation

- `src/platform-ui.css`, loaded globally after the legacy stylesheet, owns the approved lavender section bands, connected icon tabs, search/action alignment, light grid headers, alternating rows, thin dividers, numeric typography, action colors, focus treatment and mobile stacking.
- Existing global single-frame edit control and page-background rules remain authoritative. Removed competing legacy search positioning and row styling through scoped shared overrides.
- Added missing navigation section headings without changing destinations. Community uses distinct Community, Resources and Fundraising groups.
- Reporting and authenticated Community pages now include the shared account workspace header. Community has its source-specific banner and breadcrumbs; public invitation/acceptance components remain unchanged. Source has Community Guide Me commented out, so no new action was invented there.
- CRM, Store, Auction and Raffle banner substitutions were corrected to their source assets. The latter three modules' asset hashes were checked against origin/develop. Campaign, Event, Class, Reporting and Staff retain their distinct source asset mappings. Assets are not replaced with one common illustration.
- CRM Guide Me now opens a Syncfusion dialog containing the relevant source video assets. Videos load only when requested, have controls and no autoplay. Unsupported source topics do not receive invented videos. This is not a claim that every legacy help dialog across the application has been ported.
- Text/date columns align left, numeric amounts/counts right, actions/checkboxes center, including dynamically generated CRM, Reporting, Operations and Referral columns. No financial, permission or service contracts changed.
- Date defaults are explicit on all 29 statically declared date grids plus dynamic CRM, Reporting and Referral views. Date comparison handles ISO/US dates, Date instances and numeric sort timestamps; invalid/missing values stay last; stable ties and user changes of sort direction are preserved. Complete returned arrays are sorted by Syncfusion before paging. No remote DataManager/paging integration was introduced.
- CRM Scheduled/Sent grid instances now follow the active view so a stale Scheduled Date column cannot survive switching to Sent. Default sort settings are computed from view selection, not recreated by ordinary data refresh.
- Search clear controls use existing filtering/reset handlers. Row actions retain existing confirmations, permissions and routes.

## Date-field decisions

| Dataset | Default relevant date |
| --- | --- |
| Campaigns | startDate |
| Auctions / raffles / events / classes | event_datetime_str / eventDateSort / class_datetime_str |
| Auction items | start_datetime_str (opening date, not closing date) |
| Updates and team registrations | create_date / create_date_str |
| Class enrollments and promo usage | class_date_time_str / classDate |
| Class order items | active_class_date |
| Event, raffle and store orders | date_str / order_date_str |
| CRM scheduled / sent emails | notify_date / sent_timestamp |
| CRM notes / documents / pledges / payments | create_date / last_update / due_date / date |
| Social posts | scheduled_date_utc |
| Donation and account transactions | transactionDate / transactionDateStr |
| Recurring donations | paid_date, not next_due_date |
| Pledges | due_date |
| Sponsorship registrations | create_date |
| Account messages | message_datetime_str |
| Referral / commission / payout / credit / redemption | create_date / earned_date / paid_date / post_date / redeemed_date |
| Operational promo trend | actual month Date, with formatted display |
| Financial detail reports | transactionDateStr parsed as a calendar date |
| Referral programs | start_date |

## Verification evidence

- Structural check: 163 production components, no external-template/CSS violations.
- Shared UI static check: 75 grid instances, 29 literal-date grid instances, no errors. Dynamic models require the separate behavioral/browser checks; counts alone do not prove parity.
- Full suite before the last added regression cases: 93 files / 667 tests passed. Final results are recorded below after execution.
- Production build passed with existing bundle/style/CommonJS warnings; budgets were not increased. Final post-refinement result is recorded below.
- Localhost was restarted in development configuration on 127.0.0.1:4317 because its previous process did not load the new stylesheet configuration. DEV authentication was used; no synthetic proxy replaced the user's local session.
- Organization Profile desktop: approved section bands visible; input and textarea inner borders are zero, wrapper border is 1px rgb(217,223,233), no double frame.
- CRM desktop: source banner icon, icon tabs, source Guide Me dialog, populated Scheduled grid with newest dates first. Sent view's header/sorting was subsequently corrected after browser discovery of stale dynamic columns.
- Reporting desktop: shared account header present once; source banner retained; all three overview tabs have icons; Operational Insights selection works.
- Community desktop: account header, banner and section grouping rendered; removed a duplicate pseudo-element illustration and repeated root breadcrumb discovered during QA.
- Store desktop: search and Add Store both 44px high, identical top/bottom coordinates, 12px horizontal gap. No-results search and clear/reset verified without mutations. At 390px viewport, both controls are full width with a 12px vertical gap; document width 375px (no page overflow); grid content scrolls internally (600px data width in a 248px viewport).

Screenshots and per-grid/asset details are saved in the task workspace's `global-ui-batch` directory. The checks above are selected representative routes and states, not exhaustive visual sign-off of every route, role, popup or provider workflow. A transient ResizeObserver notification occurred during responsive/hot-reload checks; do not suppress errors to hide it.

## Follow-up verification boundaries

- The approved shared settings are implemented across their applicable selectors/templates; full source-versus-target visual parity remains a distinct migration verification task.
- Non-CRM legacy Guide Me labels/dialogs still require behavior-specific reconciliation; changing banner artwork is not proof that each help action works.
- Server-side truncation of an API response cannot be corrected by local grid sorting. Future remotely paged endpoints must explicitly accept and apply the same default sort.
- No deployment or production verification is included.

## Final checks

- Full regression suite: **94 files / 670 tests passed**. Added calendar-date validity, timestamp preservation, stable pre-pagination sorting, user ascending sort, view-specific CRM date settings, and numeric-versus-text column checks.
- Final production build: **passed**, initial bundle 3.05 MB with existing warning classes; no budget changes.
- Component structure: **163 components, zero errors**.
- Shared UI static check: **75 grids / 29 literal-date grids, zero errors**. Dynamic dates are separately configured as documented above.
- Git whitespace check passed after formatting the changed CRM import list.
- Final CRM check confirmed switching to Sent produces **Sent Date** while **Email remains the selected channel**. Populated Sent transaction ordering was not re-certified in this final check because the data request was still loading.
- Final Community narrow-screen check: one workspace header, one banner image, no duplicate pseudo-image, all three section headings; document width 375px at a 390px viewport.
- Final Reporting narrow-screen check: one workspace header, all three named tabs retained, Financial Overview selected; document width 377px at a 390px viewport.
- Browser viewport override reset. Localhost Store page left available for user review. No deployment/publication performed.
