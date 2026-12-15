# Migration contract and architecture review

Status: **in progress**. This is a migration of Web, not a greenfield redesign. The structural and router maps are discovery artifacts; they do not certify end-to-end parity.

## Contract

Web is the source of truth for module ownership, routes, URLs, domain names, page responsibilities, UI organization, Syncfusion behavior, APIs, models, authentication, authorization and business workflows. Before modifying a workflow, read its complete source page/template, router, navigation callers, services, models, guards and context selection. Trace actions through validation, request, response, state, error handling and navigation.

Preserve recognizable module boundaries and module-owned routers. Keep existing Web2.0 work unless a traced defect justifies a targeted change. Do not introduce state frameworks, facades, repositories, factories, generic wrappers or parallel service patterns. Search both repositories before adding shared infrastructure. Preserve organization, individual and staff experiences equally.

Preserve distributed URLs and parameter spellings, query strings, redirects and authorization. Angular standalone route arrays may replace NgModule routing wrappers while retaining module ownership and lazy loading. Document every necessary deviation. Reuse installed Syncfusion controls and shared global grid styling. A rendered page, a matching URL, a successful build or a mocked HTTP test alone is not proof of workflow parity.

Current work remains local. The previous explicitly requested preview publication was a separate completed action. No new deployment, commit, push, API mutation or infrastructure change is included in this migration pass.

## Structural findings and smallest corrections

| Evidence | Classification | Developer relearning | Disposition |
|---|---|---|---|
| Web app/root router delegates to module `*-routing.module.ts`; target formerly held 237 expanded entries in `app.routes.ts` | UNNECESSARY DRIFT | High: module owners must edit a global routing file | Corrected for 17 existing domain prefixes using module-owned lazy `*.routes.ts` files. Root aliases and public routes remain root-owned. |
| Web NgModule wrappers; target Angular standalone bootstrap/components | JUSTIFIED | Angular syntax changes, but domain ownership need not change | Retain standalone bootstrap and components; standalone Routes arrays replace routing-only NgModule wrappers. NgModules are not claimed to be technically impossible. |
| Source `pages/components/events`, `reports`, `account`; target `features/event`, `reporting`, `my-account` | OPTIONAL / existing naming drift | Medium: path correspondence differs | Document mappings; do not move working components/services simply for cosmetics. New conceptual layers are not authorized. |
| Source services under `services`; target service beside domain pages plus shared `core/api` | JUSTIFIED existing organization, pending complete API audit | Medium: service location differs | Keep the existing domain service as the sole entry point; no new API/service abstraction introduced. |
| Source separate individual page components; target many components in `individual-web-repo.pages.ts` | UNNECESSARY DRIFT candidate | High: unrelated workflows share a large file | Document first; consider separate original-named page files only after callers, tests and API behavior are traced. No broad split performed. |
| Source separate edit/detail pages; target some management/edit pages select modes with route data | OPTIONAL pending workflow evidence | Medium/high: page responsibilities may be broader | Preserve working target implementation during routing extraction. Investigate omitted fields/actions before deciding on a split. |
| Target `authGuard` checks organization URL prefixes; source often names `organizationAuthGuard` explicitly | JUSTIFIED compatibility mechanism, semantic review required | Medium: guard names alone are misleading | Preserve every existing guard assignment; do not replace based only on text comparison. Test actual authorization and backend tenant checks separately. |
| Source APIs use legacy casing and organization/account identity conventions; target normalizes session and uses `organizationIdFor` | JUSTIFIED compatibility logic | Medium: normalized fields differ | Retain canonical organization ID selection; never substitute a staff account ID for its organization. No identity mappings changed in this routing pass. |
| Source Syncfusion grids; target global grid baseline now applies to all `ejs-grid` | JUSTIFIED presentation consolidation | Low | Preserve controls, actions and internal horizontal scrolling. No UI layout changes in this pass. |
| Two source/target parameter-name differences | OPTIONAL compatibility drift requiring consumer trace | Medium | Concrete URL shapes match; parameter identifiers differ. Do not rename until handlers are traced (source history route includes typo `organizaitonId`). |

## Module coverage and remaining work

The generated structural map lists every mounted source route with its source component, corresponding target component/redirect and unresolved status. The router map lists all 36 discovered source routing files, including unmounted routers. `route-inventory.json` retains guards and file-level evidence. `source-files.json` inventories 888 source TS/template files, including non-routed components and services; this is not a claim that every file has received a semantic audit.

| Domain | Source ownership | Target ownership / status | Workflow/API/UI verification |
|---|---|---|---|
| Campaign | campaign router | campaign/campaign.routes.ts | Existing list/edit/update/intake routes retained; full workflow comparison pending |
| Event / Sponsorship | events router | event/event.routes.ts | Existing routes retained; earlier package HTTP tests exist; purchase/order/claim integration remains an identified gap |
| Store | store router | store/store.routes.ts | Items, inventory, attributes, promo codes and orders need full field/action/API comparison |
| Raffle | raffle router | raffle/raffle.routes.ts | Prize, drawing, winners, promo and order behavior pending |
| Auction | auction router | auction/auction.routes.ts | Source `auction/auctionitem` needs review: component depends on parent Input for load/auction context, so a blind alias is unsafe |
| Class / Workshop / Transportation | class router | class/class.routes.ts | Enrollment, transportation providers, scheduled pickups and detail route parameters retained; API/UI parity pending |
| Reporting | reports router | reporting/reports.routes.ts | Four route bindings retained; data/format/export comparison pending |
| Staff | staff-member router | staff-member/staffmember.routes.ts | Stronger target staff guard retained; permission/recovery workflows pending complete review |
| CRM | crm router | crm/crm.routes.ts | Contacts/groups/notes/documents/pledges/email/social/SMS retained; earlier HTTP tests cover selected contracts, not complete parity |
| Community | community router | community/community.routes.ts | Authenticated management and public invitation route distinction retained |
| Personalization | personalization router | personalization/personalization.routes.ts | Existing page/API contract retained, detailed comparison pending |
| Operations | operations router plus root guard | operations/operations.routes.ts | All target operations guards retained on each child; target resource/marketing additions preserved |
| Resource Center | source shared/page implementation; no dedicated matching router discovered | resources and core/resource-center, root public routes | Existing collection/detail route precedence retained; current resource regression tests apply |
| AI Assistant | ai-assistant router | ai-assistant/ai-assistant.routes.ts | Conversation/completed outreach URLs retained; tool actions and async state require full workflow review |
| My Account | account router | my-account/account.routes.ts | Root-relative redirects preserved explicitly; billing plan update remains a known gap |
| Organization Dashboard | root router | management and home-page-configuration, root routes | Existing bindings retained; summary calculations/context require separate audit |
| Individual Dashboard | individual router | individual/individualdashboard.routes.ts | Find & Give, tracking, recurring, pledge, wallet, sponsorship, referral and rewards routes retained |
| Individual recurring/pledge setup | white-label-support router | individual/individual.routes.ts | Legacy `recuringsetup` spelling retained; standalone signup flows remain gaps |
| Team | root router | individual pages, root routes | Invitation and captain URLs retained; behavior/API trace pending |
| Auth | auth router | auth/auth.routes.ts | Login/recovery retained; email verification and EIN recovery missing direct routes |
| Signup / White-label onboarding | newui-signup and white-label routers | partial auth/individual implementation | Onboarding, Stripe privacy/verification, nonprofit info and determination letter flows need completion |
| Incentives | incentives router | individual referral/rewards components; source URLs unmatched | Organization/individual semantics must be checked before adding aliases |
| Billing / payment confirmation / public sponsor | root router | no direct route matches | Previously identified missing/partial workflows; do not redirect to generic placeholders |
| Solutions / Features / Partners / Downloads | nested source marketing routers and root | platform/partners/root aliases, partially matched | Dynamic slug matching may account for some candidates; content/actions/deep links need manual verification |

## Routing correction details

The application router now lazily mounts domain route arrays. Existing leaf URLs, parameter names, component imports, data, titles and guard sequences are preserved. Prefixes are removed only from child route definitions, not public URLs. Account redirects return root-based UrlTrees and explicitly carry query parameters and fragments. This prevents nested routing from discarding organization/referral context. Existing page/service implementations and HTTP contracts are untouched. Same-module component imports use `./` paths; cross-domain compatibility callbacks keep explicit imports.

Static before/after comparison covers all 237 existing target entries. The frozen regression fixture captures the pre-change routing contract. Angular router tests use inert page components to avoid remote calls; they exercise recognition and query/parameter handling using actual route definitions and lazy module loaders. They do not certify real page loading, server fallback, browser refresh/back/forward, or remote persistence.

## Open verification and next implementation order

1. Complete source workflow tracing for auth/onboarding, payment confirmation, billing and public/white-label signup before implementing missing routes. These are security/payment-sensitive and must not be fabricated from route names.
2. Reconcile 64 unmatched static URL candidates and two parameter-name differences against dynamic routes, aliases and actual navigation callers. They are not 64 proven missing features.
3. Audit every interactive action, model and service endpoint in the listed modules. Record method/path/query/body/header/response/error/loading/success/navigation evidence per workflow; current static maps intentionally say pending.
4. Perform authenticated organization, staff and individual browser verification against the approved DEV setup, including tenant context, refresh/history, persisted save/reload and responsive Syncfusion interactions. Remote data mutations and communications need explicit authorization.
5. Investigate the previously reported DEV campaign 504 separately. It was not fixed by routing or styling. Read-only remote log access previously lacked approval; no retry occurred here.

No API contract changes, account/organization ID remapping, backend edits or remote verification were performed in this pass.

## Reproducing the static maps

Run `node tools/audit-migration-routes.cjs` from Web2.0. The source defaults to the sibling GoGiveAnywhere.Web checkout; pass its path as the first argument if different. The script reads source only and updates local documentation. It does not contact an API, modify source Web, commit or deploy. The frozen pre-extraction fixture is retained for regression checks.

## Payment-confirmation investigation (not implemented)

The source public root route is `confirmpayment/:intentid/:intentsecretkey`, with `transactionid` in the query string. The source ConfirmPaymentComponent retrieves the Stripe intent, handles required card action, and POSTs `give/confirm/payment` through RecurringGivingService with `transaction_id` and `payment_intent_id`; a succeeded intent displays success without another POST. Its component reads `intentId` while the router declares `intentid`, a source discrepancy that must be corrected deliberately rather than copied. Web2.0 currently has wallet Stripe integrations but no equivalent confirmation workflow. No payment call was executed. Full exception/status handling, public-link authorization contract and regression tests are required before porting this flow.

## Validation and change record — 24 September 2026

- Source Web HEAD: 048167e21ca7974ac6eee7fdea175782ec2ac93d. Source working tree remained clean.
- Full local suite: 48 files / 239 tests passed (`tests.log`). This includes frozen route contracts, all concrete existing route recognition with organization/campaign/event/QR/promo/referral query values, account redirect query/fragment preservation, and unauthenticated deep-link returnUrl behavior.
- Local production build passed (`build.log`), with existing bundle/style/CommonJS warnings. No budgets changed.
- Static route comparison: all 237 pre-existing target public route contracts and component destinations retained across 17 module-owned route files. Root route file reduced from 1,280 to 262 lines.
- Git whitespace validation passed. No commit, push, deployment, remote API test, payment operation, infrastructure change or source-Web edit performed.
- Organization/account ID mappings: no identity code changed. The explicit organizationid query parameter now survives the account social redirect; actor/account and tenant/organization identifiers remain distinct.
- Authenticated UI, real save/reload, browser server fallback/refresh/history, Stripe/OAuth, tenant enforcement and comprehensive API/UI parity remain unverified. Local route probes deliberately do not instantiate real pages or call their APIs.

Files changed: `AGENTS.md`, `src/app/app.routes.ts`; new module routes under ai-assistant, auction, auth, campaign, class, community, crm, event, individual (two routers), my-account, operations, personalization, raffle, reporting, staff-member and store; `src/app/migration-router-regression.spec.ts`; `src/app/migration-route-baseline.fixture.ts`; `tools/audit-migration-routes.cjs`; this documentation directory (maps, inventories, pre-change contract, report and validation logs). No page, service, model, backend or environment implementation was changed in this pass.

Recommended later remote verification (not executed): check authenticated organization/staff/individual navigation, direct URL and browser refresh/history on a separately approved deployment; confirm cross-tenant denial; verify persisted save/reload and provider callbacks with an approved test account. Resolve the campaign API timeout with separately authorized backend diagnostics. Do not treat local route success as proof that those remote workflows pass.


## Shared guided channel creation — 3 October 2026

User-requested deviation: new Raffle, Auction, Class and Store records now start with the same two-step guided experience as Event. Campaign's former guided step controls and completion panel are replaced by the shared guided shell. Existing module-owned routes, guards, forms, services and Expert Mode save handlers remain in place. Campaign retains its domain-specific recommendation/image polling and publication contract; Event and the other channels share the page-scoped journey coordinator. The latter prepares any server-required draft internally during a single Publish operation, without presenting a draft step or redirecting to AI Assistant. Every guided recommendation has Publish (create and enable web availability), Save (create with availability off), and Undo Changes. Event/Raffle/Auction publication opts into a narrow server-side availability operation through `guided_make_available`; existing Assistant payloads omit it and retain their closed-until-opened behavior. Store Save stops after its closed draft is created; Class Save uses its existing approval action. Campaign uses the shared recommendation card while retaining its own creation contract.

Assistant cards opt into page mode explicitly; their defaults, actions, modal editors and server routes are unchanged. Class frequency is submitted as an existing intake field. Organization checks, pending-request recovery and staged-edit validation are preserved. Focused automated checks cover these boundaries. Authenticated desktop/mobile visual verification remains outstanding because the available browser session redirects to login.


## Store merchandise publishing — 13 October 2026

This user-requested extension replaces the manual provider/variant-ID editor with a Store-owned publishing component. The original Web `origin/develop` item editor has no equivalent artwork-publishing workflow. Existing Store routes, authentication interceptor, account selection, ordinary Save flow, image picker and StoreService remain authoritative. Rendering stays in platform-ui.css; supplier credentials and routing remain server-side.

New items use POST /store/{storeid}/print-on-demand-drafts before uploading print artwork and publishing. The legacy public item-save endpoint is never a fallback. The draft ID is retained in the editor URL for recovery, scoped by backend authorization. Existing items require their details saved before publication. Publication fixes the product/variant/artwork recipe; retries use the same recipe or resume the server snapshot. Catalog products requiring another print workflow remain listed with a reason.

The backend private-draft implementation and DEV/Prod Swagger definitions were added in this pass, but are not deployed by the UI build. Deploy scanpay_print_on_demand_publishing with the appropriate per-alias POD environment values, then add/deploy the draft Gateway resource using runwayAlias. No new AppConfig key is needed. Production enablement remains an independent operational decision.

Validation: 61 Store/shared-image tests (using vitest.reuse.config.mjs), 78 backend regression checks, shared UI/component/control-flow/navigation checks, and isolated mocked browser flow at 1440px and 390px. Browser evidence is under artifacts/pod-publishing. It covers all 567 catalog options including the last option, unsupported products, variant selection, invalid artwork type, private draft creation, processing/retry, reload recovery and no public item-create fallback. These mocked checks do not certify live Printful publishing or paid fulfillment.


User-requested catalog refinement (13 October 2026): the merchandise selector excludes products marked unsupported by the provider-neutral catalog contract. Products requiring variant detail lookup remain selectable; existing detail and backend publishing validation remain in place. The count and search hint describe supported artwork products. No API, AppConfig, or Lambda change is required.

Saved organization artwork (13 October 2026): user-requested Store extension adds Use Organization Logo for organization/staff sessions with a resolved organization ID. Reuses MyAccountService profile loading and AssetDownloadService (no API credentials sent to asset URLs), unwraps the existing profile contract, and reads logo_image_url. Raster conversion retains original resolution/transparency; PNG uploads reuse the existing artwork validation. Missing logos, unsupported formats, download errors, oversized files and insufficient dimensions keep manual upload available. Async completion is guarded by session and artwork revision. No backend or AppConfig change is required.

Store print-logo refinement (13 October 2026): per user request, no new Home Page Configuration or onboarding field remains. During Store product setup, valid selected artwork can optionally be saved using Save as Organization Print Logo. The existing profile API is reused with print_logo_only and a conditional backend patch; the website logo is independent. Save checks for the new profile field before updating, retains profile values for rollout compatibility, and handles logical API errors. Merchandise prefers print_logo_image_url. Supported products are sorted by name with case-insensitive natural number ordering. Backend profile Lambdas must be deployed before this persistence feature is used. Desktop/mobile mocked browser checks pass; live storage was not mutated.


### POD pricing estimates (2026-10-13)
Product setup shows the selected variant production cost, selling price, estimated proceeds and gross margin before other costs. Selling-price form changes feed a signal so the estimate updates in the zoneless UI. Missing/non-USD costs disable new publication; below-cost and break-even prices show a warning. Shipping, taxes, processing and platform fees are explicitly excluded. No currency conversion is assumed. Deploy the updated publishing Lambda first; no new API route is needed.

Validation: 37 Store tests, all three repository UI checks, and mocked desktop (1440px) / mobile (390px) browser flows passed. Browser checks cover price changes, saved print-logo reuse, publication retry and reload recovery. Evidence: artifacts/pod-publishing/editor-1440.png, editor-390.png and results.json. No live provider mutations were performed.

## Fundraising evidence review extension — November 5, 2026

JUSTIFIED new behavior, not a Web parity repair. Web origin/develop keeps AI Assistant
conversation and completed-performance routes in its existing module and has no
learning-review packet surface. Web2.0 already owns the Outreach Dashboard at
/ai-assistant/:chatid/outreach?journey=...; this change extends that page without a new
route, navigation entry, recommendation service, or parallel planning system.

The dashboard retains its schedule/conversation requests, filters, performance SQL,
errors and deep links. A shared feature component imports only local learning-review
packets scoped to the selected campaign/Offering and signed-in organization/runway.
Staff organization context uses organizationIdFor; the selected resource comes from
the existing journey context, never from the uploaded file. Missing or conflicting
resource IDs disable the review panel. These browser checks are not server authorization.

The existing AiAssistantService reads the existing organization profile endpoint for
organization time-zone display, including staff sessions. Missing zone evidence leaves
the dashboard usable but withholds review dates and blocks a planning-reviewed draft.
The shared file picker now has an optional showFileList input, default true for existing
callers; review uses selection-only mode. The shared download service handles the JSON
blob. Shared section headings, radio/button/text controls and global CSS are reused.

Reviewer decisions remain local, unsigned drafts. They carry the source report hash,
the imported packet hash, a claimed reviewer identity, and review-context journey ID;
no server verification, plan attribution, AI writeback or execution authorization is
inferred. Fundraiser-wide totals are explicitly not assigned to the selected plan.

Trusted decision persistence and an authenticated server audit trail are outstanding.
A future endpoint must derive reviewer identity from authentication, verify organization,
resource, role, report provenance and freshness on the server, and enforce versioned
review decisions. It must not trust a local packet's hashes or claimed reviewer identity
as authorization. No infrastructure or deployment was performed for this UI extension.


## Operations CRM Outreach navigation — 11 December 2026

Required by the user: combine the Operations Contacts, Donor Groups and Communications tabs into Outreach, defaulting to Donor Engagement. The existing organization-scoped CRM workspace, sidebar, routes, support injector, tenant validation and leave guards remain authoritative. Existing contact/group/email deep links select Outreach without changing their destination. Overview and Support Activity remain available. An unscoped Outreach entry requires organization selection; no tenant is inferred. No new API or service layer is introduced.
