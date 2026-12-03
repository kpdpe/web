# Known differences and unfinished work

## Latest deployed findings

Open: foreign-campaign team administration visible after ownership denial; preview onboarding route redirects home instead of rendering local implementation; pricing mobile Annual badge overlap and missing source FAQ; campaign and callback presentation drift; unequal social callback handling across root/account aliases. Provider success needs sandbox fixtures and deployed-build reconciliation. No fixes deployed. Detailed evidence: nonproduction-verification.md and provider-visual-reconciliation.md.

## Latest operational export verification

Follow-up closes the FAQ-dark-style and generic field-name gaps recorded below: source-color styles and meaningful text/numeric/interactive-dropdown names browser-verified. Remaining partner work is complete lower-page/state/spacing/source-font comparison, not those corrected defects.

Five Why Partner FAQ object placeholders are fixed; browser single-expand behavior verified. FAQ source-dark presentation still differs. Become Partner blank validation works, but browser textboxes expose generic accessible names; full label association and lower-page spacing review remain open. Partner focused5 tests pass; full suite643 preceded FAQ changes. No full-suite count inflation.

Partner hero source-style drift corrected after paired1280/390 captures. Full-page sections, interactions, font-file fidelity and shared shell remain unverified. Reference-only provider/CDN isolation and invalid source onboarded-route exclusion are explicitly recorded; do not confuse these with target fixes or production behavior.

Stale on-screen donor/channel column visibility is corrected and browser-verified. Actual Campaign Performance and all/Event-filtered Channel Activity workbooks have expected fixture values. Source CRM email export markup is commented out, and the separate CrmComponent scaffold is unmounted/undeclared. Do not count those as missing reachable buttons. Source-equivalent visual comparisons and live nonproduction checks remain open; destination URL and a second authorized tenant are still needed. The provided account is not stored in these reports.

## Backend extension completed locally

With explicit user approval, the backend now clears explicit empty action lists while preserving omitted/null sections. The frontend guard is removed. Required template descriptions and published-resource preview are implemented. These supersede the CRM limitations recorded below. Frontend and backend must be released together or backend first when separately authorized; neither is deployed. Passed639 frontend tests,11 backend action checks,68 marketing-resource checks and the consuming API build. Broad semantic/visual/runtime reconciliation remains open.

## Current CRM findings — September 26, 2026

Template flyers, actions, inheritance, token glossary and inert preview are now implemented; one-time/scheduled/triggered emails use source contract fields rather than a generic form body. Source date-only scheduling replaces the target time control, which had no supported request field. Resource-linked templates remain reference-based; their preview currently directs users to Resource Center.

Backend evidence: PlatformLibrary/CRMModel/CRMOperation.cs UpdateEmailTemplateAsync retains stored ActionSection when the incoming actions list is empty and retains a stored flyer when no replacement image bytes are provided. Target preserves the image and blocks false all-action deletion success. Backend deletion semantics need separate authorization/contract work, not an invented frontend endpoint. New inherited flyers require upload bytes because CreateEmailTemplateAsync does not copy another template's image URL.

Current full checks: 89 files/637 tests, production build passed, 161 structurally compliant components. Full component/visual/runtime parity is still open; tests do not close it. Four legacy pledge identifier gaps remain; privacy/authentication are deferred. Source reference has no local dependency installation for side-by-side running-source screenshots. No live mutation or deployment.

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


## Reporting continuation

Donor-summary payment-type filtering and fee/net export, and operational donor/channel transaction tables with their filters, now exist. Operational charts, drill-downs, retention/forecast, segmentation, platform-fee/promo-code reporting and all CRM reporting sections remain incomplete. Source demo organization constants were not copied into live tenant context. New reporting browser checks and auction export-warning reproduction are still pending; provider registration/build success alone is not runtime proof.

## Latest scope and disposition

Privacy/authentication are explicitly user-deferred. Five non-privacy legacy URLs now have safe recovery handling; see `web-to-web20-legacy-url-reconciliation.md`. Broken pledge contexts are not converted into invented donor IDs. Auction recovery uses the existing account list. This is a source-defect correction, not exact transactional parity.

Current discovery:159 target components;243 source/299 target mounted routes;two unmatched privacy URLs. Older counts below are historical. Full class-by-class semantics, equivalent-state source screenshots, deployed persistence and tenant enforcement remain uncertified.

## Current completion pass (supersedes historical findings below)

White-label entry/return destinations, `/onboarded`, shared file downloads, sponsor search/downloads, team captain/general-information/member hosts/invitation crop, source partner routes, signup invitation/referral context and CRM rich-text editing are now implemented; combined runtime/build/browser verification is underway. Billing is implemented from backend `available_subscriptions[*].prices`, so pricing-source discovery is no longer blocked. Uppercase signup EIN is confirmed by the organization-creation DTO. Older paragraphs saying these are absent or EIN casing is unknown are historical.

Remaining external decisions/contracts: organization identity submission, individual identity submission (the old POST only completes onboarding), username-only verification account resolution, and the broken source legacy pledge/auction route contexts. See `web-to-web20-backend-contracts.md` for exact evidence. The user was asked whether both privacy forms should use verified provider-hosted onboarding instead.

No live persistence/provider/tenant enforcement has been certified. Source-component semantic reconciliation and equivalent-state visual verification must remain separately tracked; newly matched routes or a passing build cannot close those requirements.

The full migration remains incomplete. Historical audit findings are not automatically current defects: September 25 repairs already exist for Donate Now, recurring response decoding/actions, wallet, bank verification, incentives, Contact Us, shared sponsorship, and payment confirmation.

## Confirmed current structure

- 235 source component classes and 108 target component classes at baseline.
- 91 inline target templates and 21 inline-style definitions at baseline.
- Current target has 148 production components; external HTML/CSS and one-class-per-file compliance are checked separately from functional parity.
- 34 source static public components are now ported; source-equivalent visual verification remains pending.
- 243 mounted source route entries versus 282 target entries in the refreshed static route scan.
- 19 source URL entries have no direct exact/parameter-shape match; this is not a count of missing features. Dynamic routes, redirects, and delegated implementations require inspection.
- Two parameter-name differences remain: campaign update `id` versus `updateId`, and pledge history's source `organizaitonId`/`contactId` versus target `organization_id`/`donor_contact_id`.

## Remaining implementation and verification

Organization-home embed-code Copy actions now exist with clipboard failure handling. API errors/unknown objects no longer become copyable HTML; asset URL schemes/credentials and stale-context responses are checked. Blob saving/filenames, campaign/shared reuse and browser verification remain open. Source standalone `/downloads` route provides no download_id to its input-dependent component; resolve context before adding a target route.

Email verification and signup handoff now exist at `/auth/emailverification`, with mocked verify/resend contracts and desktop/mobile target inspection. EIN retry/correction is now implemented at `/auth/eincheck`. Remaining authentication gaps include username-only pending-account resolution and white-label/sponsor destination selection. Verification never invents authenticated sessions. Newly created accounts go through login with preserved next destination when unauthenticated. Existing signup page design/native controls still need source/Syncfusion reconciliation; this continuation changed its business handoff, not its visual design.

Team-captain now loads actual API members and implements invitations, authenticated member edit and confirmed member delete with source API shapes, validation, error recovery and context cancellation. These member actions are not yet reused by campaign, organization-home or sponsor-tracking hosts. Captain general-info editor/tabs and invitation-acceptance profile upload/crop, validation and redirect remain incomplete. Billing, full white-label and sponsor/team implementations remain unfinished. Source billing promo calculation constants differ from displayed pricing; resolve that discrepancy before claiming financial parity.

EIN recovery is now implemented: correction restores a password-free in-memory draft; new-organization retry explicitly sends ignore_ein:true and requires password re-entry. Unlike source, reload does not recover credentials from localStorage, and no localStorage.clear is used. Source request spells ein lowercase; the existing target EIN payload key is retained in this incremental change, so server casing compatibility still needs contract verification. No live signup was run.

1. Complete class-by-class source mappings, including renamed, delegated, dynamically created, and unrouted components.
2. Trace and restore billing plan/discount, signup/onboarding, white-label, sponsor, team, downloads, and source marketing workflows.
3. Restore CRM rich-text editing and inspect shared Search/SubMenu/PromoCode ownership.
4. Replace confirmed remaining sponsor/team production sample records after tracing API and navigation contracts.
5. Complete all module API, form, validator, permissions, and user-action comparisons.
6. Dashboard-to-community navigation and the invitation acceptance payload are restored with mocked regression evidence. Full signup invitation capture, authenticated browser behavior and source visual comparison still require verification.
7. Complete source-design comparison, authored static style extraction, Syncfusion usage review, and responsive browser verification.
8. Inspect existing test-host component metadata separately; the production compliance scanner intentionally excludes *.spec.ts.
9. Verify provider callbacks and persistence with authorized sandbox credentials. No real payments or communications have been executed.

Nonprofit information, account-onboarding, Stripe verification, determination-letter upload, EIN recovery and core email verification are implemented with mocked contract tests. Remaining verification destinations/account resolution and Stripe privacy still need completion. New routes require authenticated accounts appropriate to the operation, even where source exposed token-dependent pages publicly. Source actor-versus-organization IDs remain distinct using the existing target mapping. Full signup and provider-runtime parity is not verified.

Organization Stripe privacy has a source contract defect: the page passes an identity-data object to `AccountService.embeddingSession` where the service expects an account-type string for a GET URL. Confirm the intended server contract before implementing sensitive-data submission. This does not block independent billing/white-label/sponsor work.

Stripe verification deliberately revalidates server status/payment sources instead of trusting `ps=true` or enabling completion on an HTTP error. Its source embedded Connect mount is commented out, so no new embedded integration is invented. Bank cancellation goes through the status-check page; successful save goes to verification. Source shared styles/assets are ported, but browser visual comparison remains pending.

The source `/onboarded` route declares only path/pathMatch/guard, with no destination. Preserve this as an unresolved source ambiguity until its intended callback behavior is traced; do not blindly create a placeholder or count it as a confirmed missing component.

## Static inventory limits

Name/selector matches are candidates only. HTTP method-name candidates include non-HTTP methods and require receiver tracing. Template action discovery is not exhaustive behavior validation. The current route comparison expands mounted routes but does not prove correct destination content or runtime permissions.
# September 26 browser verification follow-up

Auction item-grid browser checks found hidden horizontal overflow and a720px grid minimum width clipping actions on mobile. Scoped external CSS restores internal scrolling at the available width. Verified visible Edit/Delete and aligned header/body at scrollLeft720, viewport390px. Source and target list/item templates expose no Excel button; only the provider warning and grid behavior were verified.

Reporting detail grids use direct Syncfusion column/aggregate model bindings instead of dynamic child directives. This narrowly avoids the browser-confirmed initialization race while preserving column fields, formatting, hidden export columns and footer totals. Browser-generated donor/campaign XLSX files verified. Full source-equivalent visual coverage remains open; see web-to-web20-visual-verification.md. No API contracts or source checkout changed.
