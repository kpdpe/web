> Superseded implementation layout: Campaign now uses the shared six-channel Operations page. See [platform-channel-operations.md](platform-channel-operations.md) for the current reuse map, routes, recommendations, and limitations.

# Platform Campaign Management — discovery and reuse decisions

The screenshot defines the information hierarchy. Existing global GiveAnywhere controls and purple section styling remain authoritative. This is a new platform route; organization campaign routes and mutations remain unchanged.

| Requirement | Existing implementation | Decision | Reason |
|---|---|---|---|
| Platform access | `src/app/features/platform-growth/platform-growth.guard.ts`, `OperationsAccessService`; backend `DataModel/Account/OperationsAccessPolicy.cs` | Reuse | Require designated platform owner or platform operator, not merely resource-center access. |
| Workspace navigation | `shared/layout/account-workspace-header.component.*`, `management/management-console.page.html` | Reuse / extend link | Preserve existing account menu and organization route. |
| KPI cards | `operations/commission-dashboard.component.html`, `operations/support/support.component.html` | Reuse conventions | No generic KPI component exists; use a data-driven repeated card block, not copied dashboard logic. |
| Campaign listing | `campaign/campaign-list.page.*`, `CampaignService`, `Campaign` | Extend domain model/service | Existing list includes organization mutations. New platform read view uses the existing model and Syncfusion grid without importing those actions. |
| Details and totals | `QRCodeModel/CampaignOperation.GetCampaignAsync`, `SelectedCampaignLookup`, `CampaignInfo` | Reuse backend mapper | Existing `received_amount`, `percent_goal`, and `gifts` are authoritative. Gifts are not unique donors. |
| Donation reporting | `reporting/ReportingService`, `reporting-operational-queries.ts` | Preserve | SQL reports are organization-bound; no caller-supplied cross-organization SQL. Historical/recurring breakdown cannot be inferred from campaign totals. |
| Teams | `TeamModel/TeamOperation.GetTeamsAsync`, `shared/teams/campaign-admin.models.ts` | Reuse | Platform endpoint authorizes parent before loading child teams. |
| Organization selector/context | `AuthSessionService.organizationContext`, `AccountWorkspaceHeaderComponent`, `OperationsAccessPolicy.ReadAccountAsync` | Reuse identity, new local filter | Filtering must never rewrite authenticated session or impersonate another organization. |
| Notes, assignments, audit | `operations/support/SupportService`, `IncidentDetailComponent`, `IncidentActivityComponent` | Reuse incident workflow by navigation | These persist incident-scoped records. They are not a campaign note store or campaign lifecycle audit. Do not invent records or mislabel updated timestamps as audit events. |
| Charts/filters/table/dialog | `OperationalReportsComponent`, Syncfusion installed modules, `shared/ui/grid-date-sort.ts` | Reuse controls/utilities | No additional dependencies, no duplicate UI framework. |
| Dates/currency | `gridDateTimestamp`, Angular CurrencyPipe; account `IANATimeZone` and `CurrencyCode` | Reuse | UTC timestamps sorted before pagination; display in record organization's zone. Never combine currencies. |
| Platform aggregate endpoint | Existing `/{organization}/campaigns`, `organization/{organization}/campaigns/all`; `ReferralAPIGetPlatformCommissions/Function.cs` | New secured GET endpoint | Existing campaign APIs are tenant scoped. New endpoint reads bounded pages, scopes runway, validates each parent, and invokes existing mapper. |

Inspected Web reference: `migration/web-origin-develop/src/app/services/campaign.service.ts`, operations page/router and campaign routes. Existing create/update payloads distinguish actor and owner. The new view does not change these contracts.

Financial discrepancy avoided: screenshot calls the count “Donors”; `CampaignInfo.Gifts` is a gift count. Display “Gifts”. Status is displayed as stored; do not equate hidden, suspended, and closed campaigns. No fabricated monthly series, growth percentages, owner assignments, or payment-failure alerts.

Scope: Overview, All Campaigns, Needs Attention, selected campaign details. Other five channels remain unchanged. New read endpoint requires deployment before real DEV data can load. Campaign writes and organization impersonation remain unavailable until an explicit authorized context workflow exists.

## Delivered source

Route: `/operations/campaigns`. Only the platform Campaign Management tile uses this route. Existing `/campaign` organization list, editors, publication, and donation routes remain unchanged.

Implemented: Overview with status distribution, lifetime totals in one selected currency, upcoming deadlines and recently updated campaigns; searchable/filterable/paginated/exportable All Campaigns; setup/launch Needs Attention checks; selected campaign details in a modal or details view; organization context; read-only team list; campaign-correlated navigation to existing Support incident search.

### Files reused unchanged

- `src/app/core/api/api-client.service.ts` and `api-response.ts` — authenticated requests and business-error handling.
- `src/app/core/auth/operations-access.service.ts`, `auth-session.service.ts`, and `features/platform-growth/platform-growth.guard.ts` — account/session isolation and platform-only designation.
- `src/app/shared/layout/account-workspace-header.component.*` — account navigation.
- `src/app/shared/ui/grid-date-sort.ts` — timestamp sorting and missing-date handling.
- `src/app/shared/security/trusted-resource-url.ts` — public-link restrictions.
- `src/app/features/operations/support/support.service.ts`, incident detail/activity components — existing persisted note/assignment/audit workflow.
- `PlatformLibrary/DataModel/Account/OperationsAccessPolicy.cs`, `CampaignInfo`, `CampaignDb`, `CampaignOperation.GetCollectionResult`, and `TeamOperation.GetTeamsAsync` — authoritative access, records, amounts, gift counts, and teams.

### Files extended

- `src/app/shared/search/search.component.ts` — backward-compatible query-change output; the campaign page reuses its magnifier, clear behavior, and global search styling.

- `src/app/features/campaign/campaign.service.ts` — two platform read methods; follows every cursor before publishing aggregate results, rejects loops/environment changes and partial failures.
- `src/app/features/operations/operations.routes.ts` — guarded lazy route.
- `src/app/features/management/management-console.page.html` — platform campaign destination only.
- `src/app/features/operations/support/support.component.ts` and `support-landing.page.ts/html` — optional initial incident search from campaign query parameter; existing callers keep their defaults.
- `src/platform-ui.css` — scoped composition using existing global controls and tokens.
- `PlatformLibrary/QRCodeModel/GetCampaignInfoList.cs` — compatible overload with `persistMetadata: false`. Existing two-argument callers retain their original behavior. The platform read opts out of URL/code/index backfills. Financial and status calculations are unchanged.

### New files

- `src/app/features/operations/platform-campaign.page.ts/html/css`.
- `src/app/features/operations/platform-campaign.model.ts` — context extension of existing `Campaign` plus operational checks, not a replacement editor model.
- `src/app/features/operations/platform-campaign.spec.ts` and `platform-campaign-page.spec.ts`.
- `tsconfig.platform-campaign.spec.json` — focused regression compilation.
- `PlatformOrganizationAPI/OrganizationAPIGetPlatformCampaigns/Function.cs`, `GetPlatformCampaigns.csproj`, and `aws-lambda-tools-defaults.json`.
- `PlatformOrganizationAPI/OrganizationAPIGetPlatformCampaigns.Tests/Program.cs` and `CampaignChecks.csproj`.

### API contract and deployment

New GET `/operations/campaigns` returns `{ items, next_cursor, runway, read_at }`. Optional `cursor` pages through records; optional `campaign_id` returns a verified record and teams. The new boundary is necessary because existing campaign/reporting endpoints are organization-scoped. It uses API Gateway verified Cognito claims, `OperationsAccessPolicy`, the current Lambda runway, and parent-account verification. Ordinary organizations, ordinary staff, and resource-center-only access cannot use it. Teams are additionally filtered to the verified campaign and runway. No request-supplied actor or owner can authorize access.

Each scan evaluates at most 12 records; empty filtered pages retain the next cursor. The UI loads the complete result, then sorts and paginates. Reads are eventually consistent, not an atomic historical snapshot. Explicitly scoped `Campaign.Runway` is required; legacy records missing it are excluded rather than guessed. No database table or schema was added.

Before live use, publish `ScanPay.Lambda.GetPlatformCampaigns`, attach the existing deployment's read permissions for Campaign/Account/Organization/Team and the shared mapper's account-name dependencies, configure aliases, and add the Cognito-authorized GET route plus CORS and Lambda invoke permission. Follow existing `${stageVariables.runwayAlias}` conventions (`gany_dev` / `gany_prod`). The handler is `ScanPay.Lambda.GetPlatformCampaigns::ScanPay.Lambda.GetPlatformCampaigns.Function::FunctionHandler`. This task did not deploy infrastructure or mutate cloud records.

### Verification

- Angular development build passed.
- Angular production build passed: 3.05 MB initial bundle, above the existing 2.50 MB warning threshold. Existing component-style/CommonJS warnings remain; budgets unchanged.
- Focused Angular suite: **6 files, 62 tests passed**. Covers complete paging, failure/no-partial-total behavior, environment changes, organization endpoint compatibility, timezone boundaries, all four view states, single-currency filtering, mismatched detail ownership, stale details, permission revocation, platform guard personas, existing campaign workflow checks, Support API contracts, and existing shared-search regressions.
- Backend build passed; **11 checks passed** for platform authorization decisions, cursor validation/environment isolation, and exact shared decimal/gift totals. Live financial reconciliation is not claimed.
- `check-platform-ui.cjs`, `check-component-files.cjs`, `check-control-flow.cjs`, and `audit-go-back.cjs` passed.
- The normal broad Angular test compilation was blocked by existing `SponsorshipOrdersComponent.eventId` errors. A focused configuration ran the relevant tests without changing unrelated code. Vendor rendering is mocked in state tests, following existing campaign tests; these are not browser visual tests.
- .NET initially encountered a corrupted existing package-assets cache; `-p:DisablePackageAssetsCache=true` allowed the build/checks without deleting shared files.
- Browser verification attempted twice through the provided in-app browser; creation/initial navigation timed out. Desktop/tablet/mobile screenshots, real account login/denial, and live API reads remain unverified. Git diff inspection also returned `must be run in a work tree`; no commit was made.

### Remaining functional gaps

This is a read-only operational implementation, not full mockup parity. Historical monthly one-time/recurring charts, unique donor counts, payment-failure/inactivity/goal-risk detection, campaign-specific persistent notes and assignments, a campaign-wide audit timeline, and delegated editing/context switching require additional supported contracts. Those capabilities are not fabricated. Notes/assignments/audit currently use existing support incidents, with a campaign-ID search link; a campaign without an incident has no note store here. Missing stored public URLs are not silently generated.

Stored statuses are displayed verbatim (Running, Created, Closed, etc.), and the count is labeled Gifts. Support history is not mislabeled as a campaign audit. Existing organization CRUD and payment flows are not changed. The other five fundraising modules are outside this implementation.

### Reproduce checks

```powershell
node node_modules/@angular/cli/bin/ng.js test --watch=false --ts-config=tsconfig.platform-campaign.spec.json --include='src/app/features/operations/platform-campaign*.spec.ts' --include='src/app/features/platform-growth/platform-growth.guard.spec.ts' --include='src/app/features/campaign/campaign-remediation.spec.ts' --include='src/app/features/operations/support/support.service.spec.ts' --include='src/app/shared/search/search.component.spec.ts'
node tools/check-platform-ui.cjs
node tools/check-component-files.cjs
node tools/check-control-flow.cjs
node tools/audit-go-back.cjs
dotnet run --project OrganizationAPIGetPlatformCampaigns.Tests/CampaignChecks.csproj -p:DisablePackageAssetsCache=true
```

Run Angular commands in Web2.0 and the .NET command in PlatformOrganizationAPI.


