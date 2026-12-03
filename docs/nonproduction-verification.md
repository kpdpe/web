# Nonproduction verification — September 26, 2026

## Scope and environment

User confirmed Web at https://stage.gogiveanywhere.com and Web2.0 at https://preview.gogiveanywhere.com. Two user-provided organization accounts signed into preview successfully. HurttDemo also signed into source staging successfully. Passwords and tokens are intentionally excluded from this report.

Target repository HEAD at inspection: `7b5a08f81144800de8d0eef2059070fc696f267a`; working tree was clean before this documentation update. Deployed build SHA was not established, so deployed observations must not be equated with local build certification.

## Verified observations

- Both sites serve their home pages and authenticated management consoles.
- HurttDemo resolves to organization `1d3a11d5-ece9-4a24-ab3a-1b601fa15861` in both campaign-page links.
- The second account resolves to organization `f317c6bc-cdb8-4eac-9e46-c2c7bf52dcab`, confirming a distinct tenant rather than another user in the same organization.
- Campaign lists show matching sampled names, descriptions, amounts and dates for HurttDemo. Source rendered 50 data rows; target rendered 20. Different page sizes are not evidence of missing records; full pagination reconciliation is pending.
- Paired desktop screenshots show remaining visual differences: header spacing, hero height/background, title size, button casing/style, search field treatment and grid density. Source date text is zero-padded whereas target date text is not. This is not visual parity certification.

## Failed tenant-boundary check — high priority

Reproduction, using only the two approved tenants:

1. As HurttDemo, open Campaign Management and Edit on `TEST Campaign 6`.
2. Capture the observed route `/campaign/edit/ff3b96aa-6e25-4eaa-b7dc-1a64020942e3`.
3. Sign out through the account menu and sign in as the second organization.
4. Navigate to that same observed editor route.
5. The main form correctly displays `Campaign was not found.` and disables Update Campaign.
6. Select Teams Fundraising. Despite the ownership failure, the grid displays `test team`, associated with `TEST Campaign 6`, dated 12/30/2025. Add Team and row Edit/Delete/Open Team Page controls are visible.

No foreign-team action was clicked and no write was attempted. This proves an administrative UI isolation failure; it does NOT prove cross-tenant write access. Some team data may intentionally be public, so confidentiality impact and public/private endpoint responsibilities require review. Backend write authorization remains unverified.

### Local code trace

- `campaign-edit.page.ts` ngOnInit calls loadCampaign and loadTabData independently. Missing ownership returns from loadCampaign without stopping child loading. selectTab/loadTeams check campaign ID presence, not ownership.
- `campaign.service.ts` getCampaignTeams requests `GET /campaign/{campaignId}/teams`.
- `PlatformTeamAPI/TeamAPIGetTeams/Function.cs` campaign branch calls TeamOperation.GetTeamsAsync using CampaignID; no explicit campaign-owner check is present in that branch. Shared request authorization/deployed version were not fully traced.
- `PlatformLibrary/TeamModel/TeamOperation.cs` GetTeamsAsync queries and caches by campaign ID without tenant context. Authorization must precede this operation; cache shape alone does not prove a vulnerability.

Required remediation/reverification: establish ownership before child requests/actions, clear/cancel stale child data when context changes, enforce management authorization server-side while retaining intentional public team behavior, and verify both tenant directions and read/write denials with controlled fixtures. Do not attempt destructive foreign-record writes to demonstrate the issue.

## Evidence

Files under the workspace `visual-comparison-continuation` directory:

- `stage-campaign-desktop.png`
- `preview-campaign-desktop.png`
- `preview-cross-tenant-campaign-denied.png`
- `preview-cross-tenant-team-disclosure.png`

## Still unverified

- Comprehensive equivalent-state desktop/mobile visual comparisons across all pages.
- Complete pagination/data reconciliation and remaining component review.
- Save/reload persistence and cleanup of controlled test mutations. Not attempted during this investigation.
- Provider callbacks. Local preview configuration uses a test-mode Stripe key and dev API; deployed provider configuration/callback destinations were not confirmed. No provider transaction attempted.
- Backend tenant write denial and cross-domain resource authorization. The main-form denial alone is not sufficient.

No business records changed, payment/provider transaction, outreach, deployment, commit or push occurred. This verification batch FAILED the tenant-boundary acceptance criterion and does not close migration verification.
