# Platform Account Management

## Implemented experience

The Platform Operations Account Management tile opens `/operations/accounts`, guarded by login and the same platform designation used for fundraising oversight. It provides Overview, All Accounts, Needs Attention, and Account Details.

The shared search control includes the green Search button and compact purple Reset Filters. Filters cover stored account status, subscription plan, saved onboarding state, and creation date. The directory includes organization name/ID, contact email, plan, onboarding state, creation/update dates, and evidence-based attention items. It sorts timestamps before paging and exports Excel.

Selecting an organization opens a quick-view drawer. Open Account Details retains the verified record and opens the full workspace: Overview, Profile & Contacts, Onboarding, Users & Access, Plan & Billing, Fundraising Channels, Support & Notes, Activity & Audit. Channel links carry the organization filter. Existing Support opens with the organization ID search. Organization-workspace entry is offered only when the record matches the existing authenticated organization context; platform access does not create an impersonated session.

## Reuse and boundaries

- `PlatformRecordsState` extracts the existing channel request lifecycle. Both accounts and all six channels now reuse loading/error state, session/access invalidation, stale-response protection, selected-record identity checks, drawer state, and reset logic.
- `OperationsSummaryComponent` renders the same KPI strip for accounts and channels, with domain-specific card values.
- `OperationsFilterBarComponent` extracts the existing channel Search/Reset controls. Both pages project their domain-specific filters into it.
- `OperationsService` and `readPlatformPages` handle complete cursor pagination, environment checks, loop detection, and detail validation. No parallel account service or framework was added.
- Existing AccountWorkspaceHeader, Syncfusion controls, organization date formatting, date comparison, and global platform CSS provide rendering and behavior.
- Existing `StaffMember`/`StaffPrivilege` contracts and backend `OrganizationOperation.GetStaffInfoListAsync` provide read-only staff/permission data after parent and child runway/organization checks.
- Backend uses existing Account/Organization records and stored subscription fields, with an explicit response allowlist. Processor tokens, banking records, security settings, billing identifiers, and raw storage objects are excluded. No default subscription is synthesized for missing data.
- Profile readers in the source can backfill data on read. This read-only directory instead projects stored fields and reuses `Address.ToFormattedAddress` without triggering those writes.

Inspected the existing MyAccountService profile, onboarding, subscription methods; StaffMemberService; OperationsSupport; source Web account service; organization profile/staff handlers; OperationsAccessPolicy; AccountDb, OrganizationDb, SubscriptionInfo, and staff models; the migration architecture contract and current channel implementation. Tenant endpoints, current My Account workflows, and organization staff mutations retain their existing authorization.

## Data availability

The backend does not currently provide platform account-manager assignment, standalone account follow-up tasks, live payment-provider verification, or a full account administrative audit feed. These are identified explicitly. No fabricated names, deadlines, health scores, invoices, or payment statuses are rendered. Saved `onboarded` status is labeled Recorded complete; other lifecycle states are not treated as proof of processor verification. Record-updated timestamps are not described as last login/activity.

This release implements the read-only operational UX and existing support/channel navigation. New privileged account/profile/access/billing edits, account-manager assignment, and a new audit system are not implemented. The existing authorized organization workflows remain the editing entry point. The prototype's sample organizations are not used by the application.

## Backend release requirements

`GET /operations/accounts` and `GET /operations/accounts?account_id=<ID>` route to the existing Operations read Lambda (`ScanPay.Lambda.GetPlatformCampaigns.Function`). The handler recognizes the account resource only after the existing Cognito-claims and OperationsAccessPolicy gate. Campaign/channel requests retain their existing contracts.

Publish the updated Lambda and bind the new GET resource to its environment alias using the existing Cognito authorizer. Ensure read-only IAM access to Account, Organization, and OrganizationStaff/OrganizationID-index in addition to the existing channel permissions. Cursors are scoped to accounts and the current runway. Lists scan bounded pages and emit totals only after successful completion; unknown/malformed cursors and cross-environment records are rejected. No cloud deployment or IAM/API Gateway changes were performed in this task.

## Verification

- Development build passed; production build and final checks are recorded in the task response.
- Focused frontend coverage includes account route authorization, complete pagination, late-page failure, environment mismatch, response identity, missing staff data, saved-status semantics, filters, organization time zones, drawer/full view, context restrictions, revoked permissions, and stale responses, plus existing channel/support/search regressions.
- Backend coverage includes account allowlists, environment/type checks, cursor isolation, stored subscription fidelity, missing profiles, sensitive-field exclusion, and existing channel authorization checks.
- Platform UI, component-file, Angular control-flow, and Go Back audits passed.
- Authenticated DEV integration and desktop/mobile visual verification remain unverified. Static checks and mocked tests do not certify those experiences.
