# Merge decisions — September 26, 2026

## Local reconciliation decisions — September 27, 2026 UTC

- Social callback uses source card presentation and existing target API service. Organization comes only from the authenticated session, never OAuth state. Reject missing code/platform and provider errors; retain cancellation handling and tear-down safety. Both existing aliases use the same component/public shell.
- Campaign list restores source guide content, hero treatment, date format and50-row page size. Deletion must first confirm no transactions using the existing reporting API; invalid/missing count fails closed. Capture/check tenant context across awaits. This client guard does not replace backend authorization or transaction safety.
- Pricing restores source mobile cards and FAQ groups using Syncfusion. Preserve target query parameters while adding source plandetails. Keep readable contrast. Source FAQ and price table disagree on Start fees, so refer FAQ answers to the existing comparison rather than introduce contradictory financial constants. Pricing remains partial; this is not approval of other target design differences.

## Latest design authority and provider handoff

Web design/style/functionality governs pricing and callback reconciliation; no explicit approval of their target redesigns was supplied. Preserve justified target improvements without using them as blanket approval for source omissions. User will manually validate Stripe callbacks; record deferred/user-owned, never passed. Preview currently serves a September25 artifact predating current migration routes; see preview-deployment-identification.md. No deployment authorized.

## Operational grid verification correction

Paired partner visuals justify scoped source-style corrections only: restore font-family declaration, fw-* precedence, inherited subtitle color, zero main padding, Bootstrap5 gutters, source mobile paragraph sizing and button radius. Keep the valid target navigation shell and accessibility focus outlines; do not rewrite global styles or copy reference-only runtime workarounds into Web2.0.

Retain the shared target operational grid but bind computed column models so mode and drill-down transitions update visible columns. Do not add export buttons for commented-out source email grids or the unmounted CrmComponent scaffold. Preserve target Campaign Performance export and verify its downloaded values. No router, API, tenant or permission changes.

## Authorized backend extension supersedes temporary CRM limitation

User approved local backend work. Use the existing update endpoint, not a new deletion endpoint: null/omitted section preserves; explicit empty array clears; null arrays reject. Remove the temporary frontend guard. Preserve existing tenant/default-template enforcement. Backend empty-section formatting performs no unnecessary catalog request. Regression checks capture DynamoDB updates in memory; live persistence is not claimed. Coordinate future backend/frontend release only after deployment approval. Published-resource preview now reuses AssetDownloadService rather than a new fetch/auth layer; validate UTF-8/3 MiB and keep the preview inert and out of saved payloads.

## Latest CRM integration decisions

- Reuse existing CrmEditPage, CrmService, FilePicker and Syncfusion dialogs/forms; no new API or state layer. Preserve published Resource Center references and editor sanitation.
- Restore source action fields, flyer bytes, inherited template/event metadata and token glossary. Preview uses sandboxed HTML with inactive links; no email is sent and no provider control is replaced.
- One-time email uses email_address_id/group_ids/group_type; schedule uses schedule_notification and date-only notify_date; trigger configuration uses GET/PUT /crm/emails/trigger, not target's former POST of generic form values.
- Keep actor and organization separate. Reject account-context changes before writes, use only verified senders and loaded recipient/event IDs, cancel superseded recipient/event requests.
- Preserve unknown stored trigger flags; explicitly disable deselected known flags. Source's fallback that could re-enable deselected triggers is not copied.
- Remove nonfunctional scheduling-time UI: neither Web nor the traced ScheduleNotification contract supports a send-time field. This is not removal of a working target improvement.
- Backend retains empty action lists and unchanged flyer URLs. Block misleading deletion success; require image bytes for newly inherited flyers. No backend edit is authorized or performed here.

This is an implementation checkpoint, not a certification of complete parity.

## Reporting continuation

- Reuse shared Search for source payment/channel filters. Keep fee/net export columns hidden in the donor grid and include them in Excel, without changing live column visibility.
- Reuse ReportingPage and its domain service/router, not a new reporting architecture. Operational rows use source `public.vwcampaigndata` and its pledge CASE expression; preserve paid-plan gating, canonical tenant ID, and explicit sample-data API flag. Never substitute the source hardcoded demo tenant.
- Cancel superseded/destroyed requests and reject empty or unavailable live campaign selections rather than broadening SQL. These correctness improvements preserve source validation intent.
- Register installed Syncfusion export/checkbox providers. Do not weaken builds or tests to suppress warnings.
- Operational donor/channel tables are partial integrations. No completed status is assigned to source dashboards or CRM report menus.

## Latest legacy recovery and browser corrections

- Preserve five broken non-privacy URLs using module-owned routes and original guards. Offer explicit context recovery rather than invent identifiers. Existing target setup/list workflows remain unchanged.
- Restore Web's team edit/delete icons with accessible labels; text was overlapping inside icon-sized controls. Keep the global grid convention and local data-scroller override; verify header/body scrolling together.
- Syncfusion template rows can be copies. Match stable member IDs against the loaded team, rejecting unknown IDs and mismatched teams; do not require object reference equality. No permissions or endpoint changes.
- Initialize source partner palette variables at the partner host, not globally. Desktop/mobile colors rechecked.
- Preserve the lazy CRM editor stylesheet and unchanged budgets. Correct shared popup mock isolation without weakening assertions or increasing timeouts.
- Privacy/authentication are deferred by the user, not completed.

## Organization-home downloads

Restore missing source clipboard actions without replacing the existing target read-only code layout with a duplicate modal. Preserve exact snippet text for copying, but never execute it or bypass Angular sanitization. Keep target response envelopes with string html/content/data/url fields; reject unknown objects instead of presenting JSON as code. Display failures in status rather than copyable fields. Keep current HTTP(S) asset-link opening with no opener and reject executable URLs/embedded credentials; actual blob/filename parity remains open. No new dependencies or service layers.

## Team member actions

- Restore source invitation, edit and confirmed-delete responsibilities in the existing captain component/service; no parallel API layer. Preserve source request body/URLs and source requirement for authentication when updating a member.
- Keep target captain shell and global grid convention. Source modal is replaced by installed Syncfusion Dialog; source form labels/classes and required fields retained. Search and source page-size choices restored. This is not full source captain layout parity or coverage of other shared-member hosts.
- Reject an empty semicolon-only email list (source validator allowed an empty parsed array). Keep form values on failure; clear/cancel context on account/route changes; reject rows with a different explicit team_id. Do not route a row's team_id into a different team mutation.
- Billing update/discount paths were confirmed from source ApiPath, but conflicting visible prices and legacy promo constants are still unresolved. No financial request or speculative privacy request added.

## EIN recovery and team data

- Restore source EIN route and two recovery choices; retain plan/referral/query context. Draft lives only in existing AuthService memory and excludes password; ask for re-entry for new-organization retry. Never copy source credential persistence or clearing all localStorage.
- Preserve existing target organization signup payload, adding ignore_ein only on explicit retry. No automatic bypass of EIN checking. Source/target ein casing difference is documented for follow-up.
- Preserve target captain shell/grid while replacing its invented member with the source GET members contract and member_email column. No fabricated status or fallback records. This is a data-responsibility correction, not a complete source TeamUpdateComponent port.
- No new service layer, dependency, inline template/style or build budget change. EIN CSS removes a source compiled Angular attribute from a responsive selector and resets row gap locally.

## Email verification continuation

- Preserve source `/auth/emailverification` in auth-owned router, source illustration/classes/layout and endpoint names. Reuse AuthService; do not add another auth layer.
- Store only account ID/type in tab-scoped sessionStorage, not source signup passwords or OTPs. Do not clear unrelated storage.
- Email confirmation does not return an authentication token; require login with preserved returnUrl rather than manufacturing a session or bypassing guards.
- Resend is explicit and once per click. Do not reproduce automatic send-on-load or source duplicate resend calls. Username-only verification without an account ID remains a documented gap.
- Browser inspection found target global row gap breaking source50% columns; local row gap reset restores layout. Add explicit Syncfusion input aria-label/one-time-code autocomplete. No global layout/style change.

## Signup continuation merge decisions

- Retain existing standalone/domain-owned routing, MyAccountService, IndividualService and source public URLs. Three source pages are added to signup.routes.ts rather than creating another API or router layer.
- Retain source design/classes/assets while using Syncfusion buttons and the existing Syncfusion-backed FilePickerComponent. No native replacement uploader, embedded template, inline style or budget increase.
- Preserve source's active verification sequence. Its embedded Connect mount is commented out; adding a new provider integration would be speculative. Provider-hosted bank controls remain unchanged.
- Strengthen completion checks: query `ps=true` and failed HTTP requests cannot declare success. Account/session checks prevent old responses from advancing after tenant changes. Only HTTPS asset/provider links without embedded credentials are accepted.
- Preserve query context on bank and letter handoffs. Onboarding bank cancellation routes through the existing account-onboarding status check rather than duplicating its HTTP branching in BankSetupComponent. Non-onboarding and white-label returns stay intact.
- Preserve source letter JPG/PNG format and raw-base64 body. Invalid files cannot submit, failures retain the selection, tenant changes clear it, and image contents are not persisted locally.
- Keep the source organization privacy page blocked on its mismatched service contract; do not infer a sensitive-data endpoint from the page fields.
- Sponsorship production code retained. The flaky test now explicitly accepts/cancels the existing confirmation callback; deletion must still occur only after confirmation and refresh persisted rows. This strengthens coverage rather than relaxing assertions.

## Source and target

- Source checkout HEAD: `373b2375986a39923e321f2529db070bb8ef11a7`.
- Source application reference: `origin/develop`, `11654ff19bbcde3f87a2e5565f4b336d122040fb`, per AGENTS.md.
- Target baseline HEAD: `3d506bb87976f6ebec6afaf6f23755008d5628d6`.
- Both checkouts were clean at baseline. Source HEAD differs from origin/develop in two intake-customization files; inventory reads those from the reference without changing the source checkout.

## Management console

Preserved the current target console rather than replacing it with the older source dashboard:

- Organization workspace header and account menu.
- Activity summary, charts, donor-covered fee calculations, effective transaction cost, and revenue-channel navigation.
- Management/operations layout, channel cards, icons, and responsive CSS.
- Backend-verified Operations access through OperationsAccessService.
- Staff privilege checks and subscription-dependent community/personalization access.

Restored the source dashboard's subscription refresh through the existing MyAccountService. Source evidence: `pages/components/newui-dashboard/newui-dashboard.component.ts`, `services/subscription.service.ts`, and the personalization permission logic in `services/authentication.service.ts`.

The target now refreshes subscription details on account changes, cancels obsolete requests, uses current branding add-ons, and exposes refresh failures. It does not rewrite the global authentication session or grant staff privileges from organization subscription data.

Fixed a target-only summary defect: it captured the initial session once. It now clears previous totals, cancels old requests, rechecks current permissions, and reloads using the current organization ID. Tests cover late responses, logout, staff permissions, service failures, subscription add-ons, and preserved Operations access.

The source dashboard's stored-community invitation redirect and target hint consumption were restored in the continuation below. Full management console parity remains unverified.

## Structural changes

- Extracted 91 existing inline templates without intentionally changing their behavior.
- Replaced inline styles and plural styleUrls with each component's singular styleUrl.
- Preserved existing shared CSS references via CSS imports in original order.
- Split 17 components out of individual-web-repo.pages.ts. The original file is a compatibility export barrel, preserving routes/imports.
- Existing shared constants/helpers moved to individual-page-support.ts; no new service layer was introduced.
- Removed unused imports in split files and formatted the migration files.

Known sample records in sponsor/team workflows were preserved during structural extraction, not certified as correct. Their replacement requires full source workflow tracing.

## CSS budget

The AI page previously declared campaign-recommendation.css and response-cards.css separately. Singular styleUrl combines their budget accounting into a 25.07 kB resource. The component-style maximumError was changed from 16 kB to 28 kB in production/preview; the 4 kB warning and initial bundle limits remain unchanged. This applies to all component styles, so future increases still require review. No CSS was dropped to force a build pass.

## Concurrent target edits

Resource upload/editor files changed during this run independently of the planned structural extraction. Those behavior changes were preserved and were not attributed to this migration. No source-Web edits, commits, pushes, or deployment were performed.

## Public source pages

Ported 34 static source components with their original selectors, templates and module-owned URL structure. The target /solutions landing remains the default child; source solution URLs are additional children, not a replacement for existing Platform content. Public recurring-donation marketing content remains separate from authenticated recurring-payment management.

Source bootstrap/newstyle/responsive selectors are scoped under .web-source-page to preserve existing target navigation and authenticated UI. Copied 93 referenced assets into public/assets/web-source, avoiding overwrites of target assets. Shared source CSS is loaded by an external stylesheet link in each migrated template; Angular rejected the initial absolute CSS @import, so no unresolved @import remains in these component files. Every component also retains its own external CSS file. Full visual equivalence is not yet verified.

Static source inline flex-center styles were moved into component CSS. External Guide Me links retain their source destinations with noopener/noreferrer added. These static informational pages have no editable controls requiring Syncfusion substitutions.

## Continuation: community and nonprofit information

- Retained all management subscription refresh and summary improvements. Added the source `communityId` navigation handoff for organization accounts only. Consumed the hint upon landing on Community, rather than redirecting on every future dashboard visit. No membership is submitted from this hint; unrelated storage is preserved.
- Community acceptance retains target aliases/status UI and now sends all three source request fields (`account_id`, `community_id`, `organization_id`). The owner and member remain distinct.
- NonprofitInfoComponent retains source selector, category lookup, mission 50–500 bounds, requested AI fields, generated-image flag, profile types/recommendation ID and actor-account onboarding endpoint. Category/profile/recommendation calls use the target organization identity, correcting the source profile service's assumption that actor ID always equals organization ID.
- Reused MyAccountService for the new organization recommendation and onboarding URL methods; no new service/state framework. Existing source defaults are normalized as optional session fields. Existing public signup entry URLs/redirects remain unchanged; the new child belongs to signup.routes.ts.
- Added a guard and explicit organization-account check because the source page relies on authenticated organization APIs despite declaring a public route. Staff banking/onboarding authority is not inferred from general organization route access.
- Recommendation/profile/provider failures retain input. Account changes cancel pending reads/work and prevent subsequent mutations or navigation from stale responses. Secure provider URLs must be absolute HTTPS without embedded credentials. Existing target account context and security checks are preserved.
- Source form inline styles moved to readable local CSS classes, source shared CSS reused, and the native submit input replaced with a Syncfusion button. No budget increase, competing control library or design replacement.
- Ten mocked tests cover the source request sequence, identities, invalid data, duplicate submits, failed saves, unsafe provider URLs and switching/logout races. No real AI generation, profile update, provider onboarding or invitation acceptance was executed.

## Active reporting and shared-control continuation — September 26, 2026

- JUSTIFIED: keep the existing reporting page/service/router, and extract the source analytics responsibilities into one domain-local OperationalReportsComponent and pure SQL query functions. No new service abstraction/state framework/router layer. This avoids placing all source 5,900 lines into the target page.
- REQUIRED: use the actual source sample endpoint selection/body contract; replace the earlier invented sample-data body flag. Explicit sample context is separate from live tenant context. Preserve Web's sample date rollover until a product decision changes it.
- SOURCE DEFECT CORRECTIONS: escaped SQL literals, NULLIF denominator guards, missing conversion CTE aliases, actual-amount top-donor sort, stable campaign IDs and cancellation/partial-error handling. No invented financial or identity contracts.
- REQUIRED: restore first-time donor twelve-month query, report navigation filters, footer aggregates, source chart colors/types and missing fee icon. Keep target semantic buttons and horizontal grid scrolling.
- JUSTIFIED: restore shared Read More with immutable inputs, null/long-word handling and accessible Syncfusion controls; preserve source limit/labels. Speech uses existing component ownership rather than introducing a parallel service; source restart/waveform behavior and resource cleanup are retained.
- VALID TARGET IMPROVEMENT: public email redirect rejects credential-bearing/unsafe URLs and continues after failed/timeout tracking. It retains source emailid/actionid/targetUrl spelling and unauthenticated PUT body/path. No email click was tracked live.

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
