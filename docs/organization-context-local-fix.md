# Organization/account context — local fix report

## Outcome and scope

The reproduced Campaign context failure is fixed in local source and covered by regression tests. Shared session normalization and organization consumers were reconciled across the SPA, with a separate local backend proxy-normalization fix. All changes are uncommitted local working-tree edits. Nothing was pushed, deployed, or changed in remote data/infrastructure. No deployment scripts were run for this task.

This is not certification of every deployed API or of platform-wide tenant isolation. Specific authorization and route-mapping limits below remain unresolved; do not label the entire platform verified from these tests.

## 1–2. Root cause and classification

**Frontend naming/mapping and state restoration:** CampaignListPage used a private resolver that required organizationId for organization/staff accounts. AuthService copied organization_id literally, even when absent/empty, and accepted only snake_case response IDs. Legacy AuthenticationService.setSignInResponse sets organization_id = account.id for an organization account. TokenResponse.cs describes organization_id as staff-login support. Thus an ordinary organization login with a valid account_id but no separate organization_id reached Campaign with no organization context. Restoration handled only camel/snake fields, not other historical casing or legacy id/type/token-object storage. Empty canonical strings also suppressed aliases through nullish fallback.

**Timing:** Current session restoration is synchronous, and login installs the session before emitting for navigation; no asynchronous organization-selection fetch exists in the traced SPA flow. The primary reproduced defect is not a proven network race. Campaign nevertheless read context once in ngOnInit; it now reacts to shared session changes, cancels old loads and clears old rows. A page created before login is covered locally without delays/retry loops.

**Backend mapping:** BaseLambdaClient.NormalizeRequest returned an empty DTO for a bodyless API Gateway proxy GET, ignoring accountid/organization-id path values. For Campaign this reaches GetCampaignsRequest.AccountID and then an empty list instead of a query. The local shared normalizer now fills organization/account identity from path/query parameters and preserves existing body fields. This defect affects proxy requests; legacy API Gateway mapped requests already supplying account_id follow a different path. The deployed integration mode was not queried.

Original failure chain: AuthService → AuthSessionService → CampaignListPage → CampaignService GET /{organizationId}/campaigns → BaseLambdaClient → GetCampaignsRequest.AccountID → CampaignOperation.GetCampaignsByStatusAsync/GetCampaignsAsync → DynamoDB AccountID-index. The AccountID field/key intentionally identifies the nonprofit here; no persistence keys were renamed.

## 3–4. Canonical strategy and compatibility

- The existing AuthSessionService owns the normalized session, organizationId and organizationContext signal. Login, MFA responses, programmatic session installation and localStorage restoration use the same normalizer.
- organizationId is the canonical frontend property. Explicit nonempty organization identity wins over the legacy account fallback. A distinct staff account remains the actor; its account ID never substitutes for a missing organization. Individual/unknown account types cannot acquire organization-console context from arbitrary aliases.
- An organization account may use its own accountId as the legacy organization alias, matching the reference implementation. ID aliases include organization_id/organizationId/OrganizationID/OrganizationId/organizationid and the corresponding account forms. Empty, null, undefined and their literal-string sentinels are rejected.
- Context is derived only from the current session, not unrelated storage keys, query strings, a JWT subject, or a previous login. Logout clears the persisted session/context. No new multi-organization selector or membership authority was invented; none was found in the authenticated-console flow. Public beneficiary and transportation/resource IDs retain their separate meanings.
- Organization-facing consumers delegate resolution to one shared function. Guards continue to gate authenticated organization/staff routes. Campaign additionally reacts to session arrival/change. API wrapper validation prevents malformed empty/sentinel organization URL segments from being sent.
- Backend OrganizationIdentityAttribute is an opt-in compatibility marker on five verified nonprofit read DTO properties. It allows canonical organization aliases to populate their legacy AccountID. It does not globally equate AccountID and OrganizationID. Body values remain intact, and path identity precedes query fallback. Proxy fallback is limited to organization/account keys; it cannot newly supply OperatorID, system flags or headers.

## 5. Local files modified

Web2.0 source/test files (59, plus this report), rooted at E:/GiveAnywhere/WebApps/Web2.0:

- src/app/core/auth/auth-session.service.ts
- src/app/core/auth/auth.service.ts
- src/app/features/campaign/campaign-edit.page.ts
- src/app/features/campaign/campaign-list.page.ts
- src/app/features/event/event-auxiliary-edit.page.ts
- src/app/features/event/event-edit.page.ts
- src/app/features/event/event-management.page.ts
- src/app/features/event/event-promo-code-edit.page.ts
- src/app/features/event/event-ticket-type-edit.page.ts
- src/app/features/event/sponsorship-packages.component.ts
- src/app/features/event/sponsorship-packages.page.ts
- src/app/features/store/store-attribute-edit.page.ts
- src/app/features/store/store-edit.page.ts
- src/app/features/store/store-item-edit.page.ts
- src/app/features/store/store-management.page.ts
- src/app/features/store/store-promo-code-edit.page.ts
- src/app/features/class/class-edit.page.ts
- src/app/features/class/class-management.page.ts
- src/app/features/class/class-order-edit.page.ts
- src/app/features/class/class-pickup-detail.page.ts
- src/app/features/class/class-promo-code-edit.page.ts
- src/app/features/class/class-service-provider-edit.page.ts
- src/app/features/raffle/raffle-edit.page.ts
- src/app/features/raffle/raffle-management.page.ts
- src/app/features/raffle/raffle-prize-edit.page.ts
- src/app/features/raffle/raffle-promo-code-edit.page.ts
- src/app/features/raffle/raffle-winner-detail.page.ts
- src/app/features/auction/auction-edit.page.ts
- src/app/features/auction/auction-item-edit.page.ts
- src/app/features/auction/auction-management.page.ts
- src/app/features/crm/crm-contact-activity.page.ts
- src/app/features/crm/crm-edit.page.ts
- src/app/features/crm/crm-management.page.ts
- src/app/features/crm/crm-outreach.page.ts
- src/app/features/reporting/reporting.page.ts
- src/app/features/staff-member/staff-member-edit.page.ts
- src/app/features/staff-member/staff-member-management.page.ts
- src/app/features/community/community.page.ts
- src/app/features/personalization/personalization.page.ts
- src/app/features/operations/operations.page.ts
- src/app/features/ai-assistant/ai-assistant.page.ts
- src/app/features/ai-assistant/ai-assistant.service.ts
- src/app/features/my-account/my-account.page.ts
- src/app/features/my-account/my-account.service.ts
- src/app/features/home-page-configuration/home-page-configuration.page.ts
- src/app/features/management/organization-activity-summary.component.ts
- src/app/core/api/api-client.service.ts
- src/app/features/event/sponsorship-packages.component.spec.ts
- src/app/features/event/event-create-regression.spec.ts
- src/app/features/crm/crm-contact-regression.spec.ts
- src/app/features/crm/crm-social-regression.spec.ts
- src/app/core/auth/organization-context.spec.ts
- src/app/features/campaign/campaign-context.spec.ts
- src/app/features/ai-assistant/outreach-assets.component.ts
- src/app/features/ai-assistant/campaign-published.component.ts
- src/app/features/individual/giving-setup.form.ts
- src/app/features/operations/operations.page.spec.ts
- src/app/core/auth/organization-channel-contracts.spec.ts
- src/app/features/individual/giving-setup.form.spec.ts

Backend files rooted at E:/GiveAnywhere/Platform/PlatformLibrary:

- DataModel/Lambda/BaseLambdaClient.cs
- UtilityModel/AWS/Lambda/LambdaRequestHydrator.cs
- UtilityModel/AWS/Lambda/OrganizationIdentityAttribute.cs
- OrganizationModel/Request/GetCampaignsRequest.cs
- CRMModel/Request/GetDonorContactsRequest.cs
- CRMModel/Request/GetDonorContactRequest.cs
- StoreModel/Request/GetStoreFrontsRequest.cs
- ClassModel/Request/GetClassesRequest.cs
- tests/OrganizationContextChecks/OrganizationContextChecks.csproj
- tests/OrganizationContextChecks/Program.cs

Pre-change copies for files edited in this task are in C:/Users/Joe/Documents/ChatGPT/Sync Web to Web2.0/context-baseline. Local scripts, staged copies and context-manifest.json record the changes. Earlier uncommitted work was retained; the frozen legacy Web repository was not edited.

## 6–7. API mapping and modules audited

All UI entries below use canonical organizationId where they represent the authenticated nonprofit. Result labels describe the evidence, not remote certification.

| Module | UI context | API contract | Backend field / query | Result |
|---|---|---|---|---|
| Campaign | organizationId | GET /{id}/campaigns; writes retain actor account_id and staff owner_account_id | GetCampaignsRequest.AccountID → CampaignOperation → AccountID-index | Local context and proxy mapping fixed; local path traced to query |
| Event | organizationId | /organization/{id}/tickets; POST/PUT /ticket/event with actor/owner fields | TicketAPIGetTicketEvents → GetEventsRequest.AccountID (organization-id alias) → TicketOperation → EventOperation | Local context fixed; list handler/service traced; deployed mapping unverified |
| Store | organizationId | /organization/{id}/stores; writes /store with existing body | GetStoreFrontsRequest.AccountID → StoreOperation → AccountID-index | Local context/alias fixed; list query traced |
| Workshop/Class | organizationId | /organization/{id}/classes, item CRUD | GetClassesRequest.AccountID → ClassOperation → AccountID-index | Local context/alias fixed; list query traced |
| Raffle | organizationId | /organization/{id}/raffles, item CRUD | Local generic Event/raffle operations found; exported route-to-handler integration not established | Frontend CRUD serialization verified; full backend path unresolved |
| Auction | organizationId | /organization/{id}/auctions/all, item CRUD | Generic Event/auction operations found; exported route-to-handler integration not established | Frontend CRUD serialization verified; full backend path unresolved |
| Sponsorship | organizationId + eventId/eventType | /organization/{id}/sponsorship/packages; legacy account_id = org | Existing package contract retained | Frontend contract regression passes; remote/backing query not certified |
| CRM contacts/groups/documents | organizationId; separate acting account | Organization path; donor_contact and actor/owner payloads retained | GetDonorContactsRequest.AccountID → ConvertStaffToOrganizationAsync → CRMOperation → OrganizationID index | Contact read alias fixed; existing persistence tests pass; other handler mappings need further audit |
| Social / SMS / email | organizationId | /organization/{id}/social/... and existing outreach APIs | SocialOrganizationRequest/SocialRequestResolver reviewed in handler inventory | Client context fixed; provider behavior and full backend path not certified |
| Reporting | organizationId | Campaign path plus data/sql/trigger | SQL predicate organizationid; API accepts a SQL request | Context consistent; tenant enforcement of SQL API remains unverified |
| Staff | organizationId; accountId remains staff actor | Organization staff endpoints; operator fields retained | GetStaffsRequest.OrganizationID → StaffManagementAccessPolicy.RequireAsync → OrganizationOperation | Client context fixed; existing access policy preserved; full authorization execution not tested |
| Operations | organizationId for organization insights; platform scope stays separate | data/sql/trigger and operations/access | Existing Operations access check retained | Missing-context org query blocked; platform/individual-wide operator views intentionally unchanged |
| AI Assistant / Journeys | organizationId | Organization chat/outreach paths, Event details and SQL analytics | Existing AI context contracts retained | Missing-context calls blocked; canonical client context used; backend journey authorization not certified |
| Community / Personalization / settings / dashboard | organizationId | Existing organization paths and payloads | Per-domain contracts retained | Client resolution audited/reconciled; all backend CRUD paths not individually certified |
| Resource Center | Platform publishing authorization; account is author | Existing resource APIs | Existing Cognito-group/access checks retained | No forced organization alias; authorization domain differs |
| Payments / wallet / referral / rewards | Actor, payer, financial or referral account IDs | Existing domain-specific contracts | Persistence unchanged | AccountID meanings intentionally retained |
| Donation / pledge / recurring setup | Explicit beneficiary organization or campaign; donor stays accountId | Organization dashboard lookup; donation writes retain donor/payment identities | Existing giving contracts | Removed donor-account-as-organization lookup; local beneficiary test passes |

The audit searched current SPA consumers and indexed 312 local backend handlers across Organization, Store, Class, Raffle, Auction, CRM, SponsorshipPackage, SocialPost, TextMessaging, AI, Community, ResourceCenter, Payment, Referral, Rewards and Data API directories; Ticket handlers were additionally read directly. The index is search coverage, not 312 fully verified authorization paths. Navigation, guards, session persistence, API wrapper and Operations access caching were reviewed. No console organization selector was found; community organization selection is a business-resource selector, not authenticated tenant switching.

## 8–10. Additional defects and retained identities

Fixed unsafe staff-account fallback across organization modules, several AI event lookup fallbacks, missing-context Operations/AI calls, and individual donation setup incorrectly treating donor accountId as a beneficiary nonprofit. Existing tests were updated to provide real account types and explicit beneficiary context instead of incomplete mocks.

Actor account_id on campaign/Event/contact mutations, owner_account_id, staff operator IDs, wallet/card/bank identifiers, referral accounts, payer/payee identities, ticket/admission actors, author accounts, public organization/campaign IDs and community member IDs were not globally renamed. The DynamoDB AccountID-index remains unchanged. An explicit organization ID differing from actor accountId is valid for staff and is not silently overwritten.

## 11–13. Local tests, builds and results

- Frontend: node node_modules/@angular/cli/bin/ng.js test --watch=false — **46 files / 232 tests passed**, audit/context-tests4.log. Includes aliases, organization-only legacy fallback, conflict/missing IDs, legacy refresh, login-before-navigation, expired session behavior, logout/new login, ignored stale selection keys, Campaign delayed context and stale request cancellation, malformed paths, five channel CRUD serialization checks and donor/beneficiary separation. Existing CRM/social and Event package regressions pass.
- Frontend: node node_modules/@angular/cli/bin/ng.js build --configuration production — **passed**, audit/context-production-final.log; initial bundle 3.07 MB, unchanged 3.10 MB error budget. Existing size/CommonJS warnings remain.
- Backend baseline DataModel build succeeded before edits. UtilityModel, DataModel, OrganizationModel, CRMModel, StoreModel and ClassModel were compiled locally using dotnet build <project> --no-restore --no-dependencies -v:q — **all passed, zero warnings/errors in these runs**. These are edited-project builds against existing dependency outputs, not a clean platform-wide build.
- New backend OrganizationContextChecks console project restored strictly from C:/Users/Joe/.nuget/packages with NuGetAudit=false, then built with --no-restore --no-dependencies. Executing its DLL ran **15 passing pure normalization assertions**: bodyless proxy GET/casing, actor-vs-organization, header rejection, path/query precedence, mapped requests, missing identity, base64 body, opt-in aliases, no global account alias, canonical body/direct aliases and rejection of query-provided operator/system controls. No Lambda handlers or AWS clients were executed.
- Browser navigation was modeled through session/component/HTTP tests. No authenticated browser connected to a remote API was used for this issue. No synthetic test result is claimed as a real backend save/reload.

## 14. Tenant isolation and security evidence

Local tests prove client separation of organization/staff/individual identities, old-context clearing, cancellation of old Campaign reads, malformed URL prevention and constrained backend fallback. Existing guards, staff policy, Operations authorization and API authentication contracts were preserved. Client context is not a security boundary, and test-created sessions do not prove server membership.

**Unresolved security finding:** the reviewed Campaign handler and shared ProxyExecApiAsync wrapper do not show a user-to-requested-organization membership check. The local exported Campaign route names CognitoAuth, which establishes authentication but does not by itself prove tenant membership. The CRM contact read handler similarly converts account IDs without a visible membership assertion in that method. Staff has an explicit policy; this was preserved. Raw SQL reporting/AI/Operations APIs also require independent backend tenant-policy verification. Do not claim forged-tenant requests are rejected across the platform. Implementing a guessed claim/membership rule here would risk breaking legitimate staff/platform access; these policies remain required follow-up work.

## 15–16. Not verified locally and recommended later checks

Remaining unverified: deployed API Gateway proxy/mapping mode; actual Cognito claims and staff membership; server-side cross-tenant denial for every endpoint; remote DynamoDB/cache results; full Raffle/Auction route mapping; all module-specific backend CRUD paths; real browser persistence/OAuth/Stripe/provider behavior. This is a limit on overall success criteria, not a claim that local tests cover deployment behavior.

Later, with separate explicit authorization, verify an organization login whose response omits organization_id, staff login with distinct IDs, refresh/deep links and logout/login. In disposable organizations A/B, verify list/get/create/update/delete and attempt A→B identifier substitution in path/body/query while checking denial and no data mutation. Verify Campaign account_id compatibility, CRM aliases and true post-refresh persistence. Confirm reporting SQL tenant policy and existing staff/platform exceptions. **These remote steps are recommendations only: do not execute, deploy, push, commit or modify remote data under the current task.**
